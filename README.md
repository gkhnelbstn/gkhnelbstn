### Finding bad data in a report means finding it too late.

I'm Gökhan. I lead the data team at a logistics company in Türkiye, where I built the data warehouse from scratch. Outside work I build whole products, from the database to the screen. My first degree is in psychology, so I start with who will use the thing.

<a href="https://github.com/gkhnelbstn/lightweight-data-platform">
<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/pipeline-tall-dark.svg">
  <source media="(max-width: 600px)" srcset="assets/pipeline-tall-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="assets/pipeline-wide-dark.svg">
  <img src="assets/pipeline-wide-light.svg" width="100%" alt="Records flow from ERP, APIs, telemetry and files through raw, staging and checks to marts, then to reports, models and alerts. Bad records leave at the checks and go to quarantine.">
</picture>
</a>

### What I'm building

**DataFletch** · Go, Python, React, PostgreSQL · *private, pre-alpha*<br>
A self-hosted data platform: catalog, data quality, governance and data contracts in one place. Search runs on PostgreSQL, so it doesn't need Elasticsearch. Sources connect through plugins, and it recognises Turkish ID, tax and IBAN numbers by their checksums.

**Lokma** · FastAPI, React, React Native, Wear OS · *private, live*<br>
A Turkish nutrition and fitness coach for web, Android and smartwatch. You type, say or photograph a meal. The language model reads it, and the calories come from food databases wherever possible. The watch app logs meals and workouts offline.

**[Game Insight](https://github.com/gkhnelbstn/end-to-end-video-game-ml)** · FastAPI, Celery, PostgreSQL, MLflow, React<br>
A video game database that collects from Steam and predicts Metacritic scores. A new model goes live only if it beats the current one on the same test games. The whole stack starts with one command.

**[Lightweight Data Platform](https://github.com/gkhnelbstn/lightweight-data-platform)** · Python, PostgreSQL, OpenDataDiscovery<br>
My data quality layer on top of the OpenDataDiscovery catalog. Each data contract generates its own daily checks, and the results become a score you can follow over time.

### Questions I tested

- **[Is the fastest sync correct?](https://github.com/gkhnelbstn/incremental-etl-benchmark)** No. On 5M rows it took 4 s instead of 109 s, and left 10,125 rows wrong.
- **[Can a bulk fix be fully undone?](https://github.com/gkhnelbstn/safe-data-remediation)** Yes. 293,147 rows fixed in 4.0 s and rolled back in 3.4 s, with the same table checksum as before.
- **[Can freight be quoted as a range?](https://github.com/gkhnelbstn/freight-price-prediction)** Yes, with 41% less error than a per-kg rate card. On ocean freight the rate card still wins.
- **[Where do Helsinki's buses lose time?](https://github.com/gkhnelbstn/fleet-telemetry-lakehouse)** A streaming lakehouse on Kafka, Spark and Delta Lake answers it, stop by stop.

### Open source

When a tool I use has a bug, I send the fix upstream. Merged so far: [Apache Superset](https://github.com/apache/superset/pull/43821), [Apache SeaTunnel](https://github.com/apache/seatunnel/pull/12412) and [datacontract-cli](https://github.com/datacontract/datacontract-cli/pull/1619). Fixes for [OpenDataDiscovery](https://github.com/opendatadiscovery/odd-platform/pulls?q=is%3Apr+author%3Agkhnelbstn) are in review.

<a href="https://github.com/gkhnelbstn?tab=repositories&type=source">
<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/activity-tall-dark.svg">
  <source media="(max-width: 600px)" srcset="assets/activity-tall-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="assets/activity-wide-dark.svg">
  <img src="assets/activity-wide-light.svg" width="100%" alt="My GitHub activity over the past year: contributions per week, pull requests merged upstream and stars earned. A small truck drives along the chart.">
</picture>
</a>

### Just for fun

- A [Minecraft recipe calculator](https://github.com/gkhnelbstn/modded-minecraft-recipe-calculator-mcp) that works out the raw materials for anything in a modpack.
- A [nyan cat theme for the AWS Console](https://github.com/mertemr/aws-console-classic/pull/1), with a starfield and rainbow buttons.
- [VLC support for syncparty](https://github.com/Tahckn/syncparty/pull/2), an app for watching films in sync with friends.

### Tools I use most

Python, SQL, dbt, PostgreSQL, SQL Server, Airflow, Spark, Kafka, FastAPI, React, Superset, Power BI, scikit-learn, MLflow, Docker, AWS, Grafana

[LinkedIn](https://www.linkedin.com/in/g%C3%B6khan-elbistan-a81835189/) · [Kaggle](https://www.kaggle.com/gkhanelbistan) · [Hugging Face](https://huggingface.co/gkhnelbstn) · [ORCID](https://orcid.org/0000-0002-5492-3893)
