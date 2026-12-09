import { world, system, ItemStack, EntityDamageCause } from "@minecraft/server";

const CORPSE_PARTS = ["sbr:corpse_heart", "sbr:corpse_eye", "sbr:corpse_spine", "sbr:corpse_arm", "sbr:corpse_leg"];

// Part 7 stands. Each grants the player a passive kit (effects) plus an active power.
const STANDS = [
  {
    id: "tusk",
    name: "Tusk ACT4",
    // Golden Rotation: infinite spin nails
    active: (player) => player.applyKnockback(player.getViewDirection(), 0),
    effects: [["strength", 2, 60], ["speed", 1, 60]]
  },
  {
    id: "ball_breaker",
    name: "Ball Breaker",
    active: (player) => player.runCommand("camera @s shake 0.3 0.2 shake"),
    effects: [["strength", 3, 60]]
  },
  {
    id: "d4c",
    name: "Dirty Deeds Done Dirt Cheap",
    // Pull nearest hostile entities to a nearby alternate position (dimension hop flavor)
    active: (player) => player.runCommand("tp @s ~10 ~ ~"),
    effects: [["resistance", 2, 60]]
  },
  {
    id: "scary_monsters",
    name: "Scary Monsters",
    active: (player) => player.runCommand("effect @s speed 30 5 true"),
    effects: [["speed", 3, 60]]
  },
  {
    id: "cream_starter",
    name: "Cream Starter",
    active: (player) => player.runCommand("effect @s instant_health 1 2 true"),
    effects: [["regeneration", 2, 60]]
  },
  {
    id: "hey_ya",
    name: "Hey Ya!",
    active: (player) => player.sendMessage("Hey ya! You can do it!"),
    effects: [["hero_of_the_village", 1, 60], ["luck", 1, 60]]
  },
  {
    id: "mandom",
    name: "MANDOM",
    active: (player) => player.runCommand("effect @s jump_boost 20 3 true"),
    effects: [["night_vision", 1, 60]]
  },
  {
    id: "in_a_groove",
    name: "In a Groove",
    active: (player) => player.runCommand("effect @s levitation 5 1 true"),
    effects: [["jump_boost", 2, 60]]
  },
  {
    id: "catch_the_rainbow",
    name: "Catch the Rainbow",
    active: (player) => player.runCommand("effect @s slow_falling 30 1 true"),
    effects: [["water_breathing", 1, 60]]
  },
  {
    id: "twenty_four_hour_spider",
    name: "Twenty Four Hour Spider",
    active: (player) => player.runCommand("effect @s invisibility 20 1 true"),
    effects: [["invisibility", 1, 60]]
  },
  {
    id: "civilization",
    name: "Civilization (MildlyHot Weather)",
    active: (player) => player.runCommand("summon lightning_bolt ~2 ~ ~2"),
    effects: [["fire_resistance", 1, 60]]
  },
  {
    id: "sugar_mountain",
    name: "Sugar Mountain Spring",
    active: (player) => player.runCommand("give @s emerald 16"),
    effects: [["luck", 2, 60]]
  },
  {
    id: "tomb_of_the_trap",
    name: "Tomb of the Trap",
    active: (player) => player.runCommand("summon iron_golem ~2 ~ ~2"),
    effects: [["absorption", 3, 60]]
  },
  {
    id: "tomb_of_the_boom",
    name: "Tomb of the Boom",
    active: (player) => player.runCommand("summon tnt ~3 ~ ~"),
    effects: [["resistance", 1, 60]]
  },
  {
    id: "wrecking_ball",
    name: "Wrecking Ball",
    active: (player) => player.runCommand("effect @s strength 30 3 true"),
    effects: [["strength", 2, 60]]
  },
  {
    id: "maple_oak",
    name: "The World of King Crimson's Rest (Sleeping Slaves)",
    active: (player) => player.runCommand("effect @s slowness 10 4 true"),
    effects: [["slow_falling", 1, 60]]
  }
];

function getStandId(player) {
  return player.getDynamicProperty("sbr:stand_id");
}

function setStand(player, standId) {
  player.setDynamicProperty("sbr:stand_id", standId);
  const stand = STANDS.find(s => s.id === standId);
  world.sendMessage(`§e[Steel Ball Run] §f${player.name} awakened the stand §b${stand.name}§f!`);
}

function applyStandEffects(player) {
  const standId = getStandId(player);
  if (!standId) return;
  const stand = STANDS.find(s => s.id === standId);
  for (const [effect, amp, dur] of stand.effects) {
    try {
      player.addEffect(effect, dur * 20, { amplifier: amp - 1, showParticles: false });
    } catch (e) { /* effect not available */ }
  }
}

function hasAllParts(player) {
  const inv = player.getComponent("minecraft:inventory").container;
  return CORPSE_PARTS.every(id => {
    for (let i = 0; i < inv.size; i++) {
      const item = inv.getItem(i);
      if (item && item.typeId === id) return true;
    }
    return false;
  });
}

function consumeAllParts(player) {
  const inv = player.getComponent("minecraft:inventory").container;
  for (const id of CORPSE_PARTS) {
    for (let i = 0; i < inv.size; i++) {
      const item = inv.getItem(i);
      if (item && item.typeId === id) {
        const one = new ItemStack(id, 1);
        item.amount > 1 ? (item.amount -= 1, inv.setItem(i, item)) : inv.setItem(i, undefined);
        break;
      }
    }
  }
}

// Steel Ball: thrown at the entity in front of the player (Spin)
world.afterEvents.itemUse.subscribe(ev => {
  const player = ev.source;
  if (ev.itemStack.typeId === "sbr:steel_ball") {
    system.run(() => {
      const dir = player.getViewDirection();
      const eye = player.getHeadLocation();
      const hits = player.dimension.getEntities({
        location: eye,
        maxDistance: 12,
        direction: dir,
        excludeTypes: ["minecraft:player", "minecraft:item", "minecraft:arrow"],
        excludeFamilies: ["inanimate"]
      });
      let target = null;
      let best = Infinity;
      for (const e of hits) {
        const d = e.location.distanceTo(eye);
        if (d < best) { best = d; target = e; }
      }
      if (target) {
        // Spin damage: strong single hit
        target.applyDamage(10, { cause: EntityDamageCause.entityAttack, damagingEntity: player });
        target.applyKnockback(dir, 1.2);
        player.playSound("random.orb");
        world.sendMessage(`§e[Steel Ball] §f${player.name}'s Steel Ball hits with the Spin!`);
      } else {
        player.playSound("random.wood_click");
      }
    });
    return;
  }

  // Saint Corpse: use a part while holding all five parts to awaken a stand
  if (CORPSE_PARTS.includes(ev.itemStack.typeId)) {
    system.run(() => {
      if (getStandId(player)) {
        player.sendMessage("§e[Saint Corpse] §7You already have a stand.");
        return;
      }
      if (!hasAllParts(player)) {
        player.sendMessage("§e[Saint Corpse] §7You need all 5 parts: Heart, Eye, Spine, Arm, Leg.");
        return;
      }
      consumeAllParts(player);
      const stand = STANDS[Math.floor(Math.random() * STANDS.length)];
      setStand(player, stand.id);
    });
    return;
  }

  // Stand activation: the granted Stand Marker item triggers the stand's power
  if (ev.itemStack.typeId === "sbr:stand_marker") {
    system.run(() => {
      const standId = getStandId(player);
      if (!standId) {
        player.sendMessage("§e[SBR] §7You have no stand. Use all Saint Corpse parts to awaken one.");
        return;
      }
      const stand = STANDS.find(s => s.id === standId);
      const cd = player.getDynamicProperty("sbr:cooldown") || 0;
      if (system.currentTick < cd) {
        player.sendMessage(`§7${stand.name} recharging: ${Math.ceil((cd - system.currentTick) / 20)}s`);
        return;
      }
      stand.active(player);
      player.setDynamicProperty("sbr:cooldown", system.currentTick + 100); // 5s cooldown
      applyStandEffects(player);
      world.sendMessage(`§b${player.name} §fuses §b${stand.name}§f!`);
    });
  }
});

// Passive stand aura while the player breathes
world.afterEvents.playerSpawn.subscribe(ev => {
  if (!ev.initialSpawn) return;
  const p = ev.player;
  if (getStandId(p)) {
    const stand = STANDS.find(s => s.id === getStandId(p));
    p.sendMessage(`§e[Steel Ball Run] §fYour stand §b${stand.name}§f is with you.`);
  }
});

system.runInterval(() => {
  for (const player of world.getAllPlayers()) {
    applyStandEffects(player);
  }
}, 40);

world.sendMessage("§e[Steel Ball Run] §fLoaded. Collect Saint Corpse parts to awaken a stand!");
