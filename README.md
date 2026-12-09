# Steel Ball Run Add-on (Minecraft Bedrock)

A JoJo's Bizarre Adventure Part 7 themed Minecraft Bedrock add-on featuring the Spin-powered Steel Ball, the five Saint Corpse parts used to awaken a stand, and a roster of Part 7 stands with passive effects and active powers.

## Contents
- **Steel Ball item** (`sbr:steel_ball`): throw it to hit entities with the Spin (damage + knockback). Obtain via `/give @s sbr:steel_ball`.
- **Saint Corpse parts** (`sbr:corpse_heart`, `sbr:corpse_eye`, `sbr:corpse_spine`, `sbr:corpse_arm`, `sbr:corpse_leg`): rare drops (~5%) from zombies, skeletons, spiders, husks and creepers respectively.
- **Stand awakening**: use any Saint Corpse part while holding all five parts. They are consumed and you are granted a random Part 7 stand, announced in chat.
- **Stands included**: Tusk ACT4, Ball Breaker, Dirty Deeds Done Dirt Cheap (D4C), Scary Monsters, Cream Starter, Hey Ya!, MANDOM, In a Groove, Catch the Rainbow, Twenty Four Hour Spider, Civilization, Sugar Mountain Spring, Tomb of the Trap, Tomb of the Boom, Wrecking Ball and Sleeping Slaves.
- **Stand Marker item** (`sbr:stand_marker`): use it to trigger your stand's active power (5 second cooldown). Passive stand effects apply continuously every 2 seconds.

## Install
1. Open the `.mcaddon` file on any device running Minecraft Bedrock Edition; it imports both packs automatically.
2. In your world settings, enable the **Steel Ball Run BP** behavior pack and the **Steel Ball Run RP** resource pack.

## Use
1. Hunt zombies, skeletons, spiders, husks and creepers to collect one of each Saint Corpse part (Heart, Eye, Spine, Arm, Leg).
2. With all five parts in your inventory, use any one of them: the parts are consumed and a random stand awakens (announced in chat).
3. Use the **Stand Marker** item to trigger your stand's active power (5s cooldown). Passive effects are applied automatically while the stand is active.
4. Use the **Steel Ball** item to launch a Spin attack: the nearest entity in front of you within 12 blocks takes damage and knockback.

## Notes
- Item textures are placeholders: add PNG files at `SteelBallRun_RP/textures/items/` (steel_ball.png, corpse_heart.png, corpse_eye.png, corpse_spine.png, corpse_arm.png, corpse_leg.png, stand_marker.png) for icons to render.
- Stand powers are implemented with vanilla effects, sounds and commands; custom stand entities/models are not included.
- Balance (drop rates, cooldowns, damage, effects) can be tuned in `SteelBallRun_BP/scripts/main.js` and the loot tables.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/c6123a53-5615-4c34-a137-fa2d31c6dc0b?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=c6123a53-5615-4c34-a137-fa2d31c6dc0b
