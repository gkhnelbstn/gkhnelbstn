# Project pictures

`node draw.mjs <output folder> [repo,repo]` draws the picture at the top of each project's README, in four versions: wide and tall, light and dark. Copy the four files of a repo into its `docs/img`.

The JSON files hold the points:

- `fleet.json`: live bus positions from Helsinki Region Transport (HSL), CC BY 4.0
- `games.json`: release dates and Metacritic scores from the game database
- `empty.json`: GPS tracks from the truck simulator
- `freight.json`: predictions of the freight model next to the actual costs

The other pictures are drawn from the figures in each README, not from raw data.
