<p>
<a href="https://gkhnelbstn.github.io/gkhnelbstn/"><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="docs/img/hero-tall-dark.svg"><source media="(max-width: 600px)" srcset="docs/img/hero-tall-light.svg"><source media="(prefers-color-scheme: dark)" srcset="docs/img/hero-wide-dark.svg"><img src="docs/img/hero-wide-light.svg" width="100%" alt="Finding bad data in a report means finding it too late. A metro-style map: records from ERP, APIs, telemetry and files run through raw, staging and checks to marts. Bad ones leave at the checks for quarantine. Open the page to run the pipeline yourself."></picture></a>
</p>

I'm Gökhan. I lead the data team at a logistics company in Türkiye, where I built the data warehouse from scratch. Outside work I build whole products, from the database to the screen. My first degree is in psychology, so I start with who will use the thing.

### What I'm building

<p>
<a href="https://gkhnelbstn.github.io/gkhnelbstn/#datafletch"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/img/datafletch-dark.svg"><img src="docs/img/datafletch-light.svg" alt="DataFletch: a self-hosted data platform with catalog, quality, governance and contracts on PostgreSQL. Go, Python, React. Private, pre-alpha."></picture></a>
<a href="https://gkhnelbstn.github.io/gkhnelbstn/#lokma"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/img/lokma-dark.svg"><img src="docs/img/lokma-light.svg" alt="Lokma: a Turkish nutrition and fitness coach for web, Android and smartwatch. FastAPI, React Native, Wear OS. Private, live."></picture></a>
<a href="https://github.com/gkhnelbstn/end-to-end-video-game-ml"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/img/games-dark.svg"><img src="docs/img/games-light.svg" alt="Game Insight: a video game database that predicts Metacritic scores as a range. Celery, PostgreSQL, MLflow, React. Open source."></picture></a>
<a href="https://github.com/gkhnelbstn/lightweight-data-platform"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/img/contracts-dark.svg"><img src="docs/img/contracts-light.svg" alt="Lightweight Data Platform: data contracts that write their own daily checks, on top of OpenDataDiscovery. Python, PostgreSQL. Open source."></picture></a>
</p>

### Questions I tested

- **[Is the fastest sync correct?](https://github.com/gkhnelbstn/incremental-etl-benchmark)** No. On 5M rows it took 4 s instead of 109 s, and left 10,125 rows wrong.
- **[Can a bulk fix be fully undone?](https://github.com/gkhnelbstn/safe-data-remediation)** Yes. 293,147 rows fixed in 4.0 s and rolled back in 3.4 s, with the same table checksum as before.
- **[Can freight be quoted as a range?](https://github.com/gkhnelbstn/freight-price-prediction)** Yes, with 41% less error than a per-kg rate card. On ocean freight the rate card still wins.
- **[Where do Helsinki's buses lose time?](https://github.com/gkhnelbstn/fleet-telemetry-lakehouse)** A streaming lakehouse on Kafka, Spark and Delta Lake answers it, stop by stop.

### Open source

When a tool I use has a bug, I send the fix upstream. Merged so far: [Apache Superset](https://github.com/apache/superset/pull/43821), [Apache SeaTunnel](https://github.com/apache/seatunnel/pull/12412) and [datacontract-cli](https://github.com/datacontract/datacontract-cli/pull/1619). Fixes for [OpenDataDiscovery](https://github.com/opendatadiscovery/odd-platform/pulls?q=is%3Apr+author%3Agkhnelbstn) are in review.

<p>
<a href="https://github.com/gkhnelbstn?tab=repositories&type=source"><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="docs/img/activity-tall-dark.svg"><source media="(max-width: 600px)" srcset="docs/img/activity-tall-light.svg"><source media="(prefers-color-scheme: dark)" srcset="docs/img/activity-wide-dark.svg"><img src="docs/img/activity-wide-light.svg" width="100%" alt="My GitHub activity over the past year: contributions per week, pull requests merged upstream and stars earned. A small truck drives along the chart."></picture></a>
</p>

### Just for fun

- A [Minecraft recipe calculator](https://github.com/gkhnelbstn/modded-minecraft-recipe-calculator-mcp) that works out the raw materials for anything in a modpack.
- A [nyan cat theme for the AWS Console](https://github.com/mertemr/aws-console-classic/pull/1), with a starfield and rainbow buttons.
- [VLC support for syncparty](https://github.com/Tahckn/syncparty/pull/2), an app for watching films in sync with friends.

### Tools I use most

Python, SQL, dbt, PostgreSQL, SQL Server, Airflow, Spark, Kafka, FastAPI, React, Superset, Power BI, scikit-learn, MLflow, Docker, AWS, Grafana

[LinkedIn](https://www.linkedin.com/in/g%C3%B6khan-elbistan-a81835189/) · [Kaggle](https://www.kaggle.com/gkhanelbistan) · [Hugging Face](https://huggingface.co/gkhnelbstn) · [ORCID](https://orcid.org/0000-0002-5492-3893)
