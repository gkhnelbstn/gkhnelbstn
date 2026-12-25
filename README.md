<p>
<a href="https://gkhnelbstn.github.io/gkhnelbstn/"><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="docs/img/hero-tall-dark.svg"><source media="(max-width: 600px)" srcset="docs/img/hero-tall-light.svg"><source media="(prefers-color-scheme: dark)" srcset="docs/img/hero-wide-dark.svg"><img src="docs/img/hero-wide-light.svg" width="100%" alt="Three of these 1,500 points are wrong. An animated drawing in which the same points become a bell curve for my psychology degree, scattered spreadsheets, a data warehouse in three floors, and a grid where the three wrong points are circled. Open the page to read the story."></picture></a>
</p>

I'm Gökhan, a data team lead in Türkiye. My first degree is in psychology, and my master's thesis analysed Turkish social media posts to study cyberbullying. In 2023 I joined a logistics company whose data was spread across spreadsheets and separate systems. I built its data warehouse from scratch, and I now lead the data team.

What carried over from psychology is the first question: who will use this, and for what?

### What I build after work

<p>
<a href="https://gkhnelbstn.github.io/gkhnelbstn/#datafletch"><picture><source media="(min-width: 950px) and (max-width: 1159px) and (prefers-color-scheme: dark)" srcset="docs/img/datafletch-268-dark.svg"><source media="(min-width: 950px) and (max-width: 1159px)" srcset="docs/img/datafletch-268-light.svg"><source media="(min-width: 1160px) and (max-width: 1309px) and (prefers-color-scheme: dark)" srcset="docs/img/datafletch-340-dark.svg"><source media="(min-width: 1160px) and (max-width: 1309px)" srcset="docs/img/datafletch-340-light.svg"><source media="(prefers-color-scheme: dark)" srcset="docs/img/datafletch-dark.svg"><img src="docs/img/datafletch-light.svg" alt="DataFletch: a self-hosted data platform with catalog, quality, governance and contracts on PostgreSQL. Private, pre-alpha."></picture></a>
<a href="https://gkhnelbstn.github.io/gkhnelbstn/#lokma"><picture><source media="(min-width: 950px) and (max-width: 1159px) and (prefers-color-scheme: dark)" srcset="docs/img/lokma-268-dark.svg"><source media="(min-width: 950px) and (max-width: 1159px)" srcset="docs/img/lokma-268-light.svg"><source media="(min-width: 1160px) and (max-width: 1309px) and (prefers-color-scheme: dark)" srcset="docs/img/lokma-340-dark.svg"><source media="(min-width: 1160px) and (max-width: 1309px)" srcset="docs/img/lokma-340-light.svg"><source media="(prefers-color-scheme: dark)" srcset="docs/img/lokma-dark.svg"><img src="docs/img/lokma-light.svg" alt="Lokma, Turkish for a bite: a nutrition and fitness coach for the web, phone and watch. Private, live."></picture></a>
<a href="https://github.com/gkhnelbstn/end-to-end-video-game-ml"><picture><source media="(min-width: 950px) and (max-width: 1159px) and (prefers-color-scheme: dark)" srcset="docs/img/games-268-dark.svg"><source media="(min-width: 950px) and (max-width: 1159px)" srcset="docs/img/games-268-light.svg"><source media="(min-width: 1160px) and (max-width: 1309px) and (prefers-color-scheme: dark)" srcset="docs/img/games-340-dark.svg"><source media="(min-width: 1160px) and (max-width: 1309px)" srcset="docs/img/games-340-light.svg"><source media="(prefers-color-scheme: dark)" srcset="docs/img/games-dark.svg"><img src="docs/img/games-light.svg" alt="Game Insight: a video game database that predicts review scores as a range, not a single number. Open source."></picture></a>
<a href="https://github.com/gkhnelbstn/lightweight-data-platform"><picture><source media="(min-width: 950px) and (max-width: 1159px) and (prefers-color-scheme: dark)" srcset="docs/img/contracts-268-dark.svg"><source media="(min-width: 950px) and (max-width: 1159px)" srcset="docs/img/contracts-268-light.svg"><source media="(min-width: 1160px) and (max-width: 1309px) and (prefers-color-scheme: dark)" srcset="docs/img/contracts-340-dark.svg"><source media="(min-width: 1160px) and (max-width: 1309px)" srcset="docs/img/contracts-340-light.svg"><source media="(prefers-color-scheme: dark)" srcset="docs/img/contracts-dark.svg"><img src="docs/img/contracts-light.svg" alt="Lightweight Data Platform: data contracts that write their own daily checks, on top of OpenDataDiscovery. Open source."></picture></a>
</p>

### Questions I tested

- **[Is the fastest sync correct?](https://github.com/gkhnelbstn/incremental-etl-benchmark)** No. On 5M rows it took 4 s instead of 109 s, and left 10,125 rows wrong.
- **[Can a bulk fix be fully undone?](https://github.com/gkhnelbstn/safe-data-remediation)** Yes. 293,147 rows fixed in 4.0 s and rolled back in 3.4 s, with the same table checksum as before.
- **[Can freight be quoted as a range?](https://github.com/gkhnelbstn/freight-price-prediction)** Yes, with 41% less error than a per-kg rate card. On ocean freight the rate card still wins.
- **[Where do Helsinki's buses lose time?](https://github.com/gkhnelbstn/fleet-telemetry-lakehouse)** A streaming lakehouse on Kafka, Spark and Delta Lake answers it, stop by stop.

### Open source

When a tool I use has a bug, I send the fix upstream. Merged so far: [Apache Superset](https://github.com/apache/superset/pull/43821), [Apache SeaTunnel](https://github.com/apache/seatunnel/pull/12412) and [datacontract-cli](https://github.com/datacontract/datacontract-cli/pull/1619). Fixes for [OpenDataDiscovery](https://github.com/opendatadiscovery/odd-platform/pulls?q=is%3Apr+author%3Agkhnelbstn) are in review.

<p>
<a href="https://github.com/gkhnelbstn?tab=repositories&type=source"><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="docs/img/activity-tall-dark.svg"><source media="(max-width: 600px)" srcset="docs/img/activity-tall-light.svg"><source media="(prefers-color-scheme: dark)" srcset="docs/img/activity-wide-dark.svg"><img src="docs/img/activity-wide-light.svg" width="100%" alt="My GitHub activity over the past year, drawn as points: contributions per week, pull requests merged upstream and stars."></picture></a>
</p>

### Outside work

- A [Minecraft recipe calculator](https://github.com/gkhnelbstn/modded-minecraft-recipe-calculator-mcp) that works out the raw materials for anything in a modpack.
- [VLC support for syncparty](https://github.com/Tahckn/syncparty/pull/2), an app for watching films in sync with friends.

### Tools I use most

Python, SQL, dbt, PostgreSQL, SQL Server, Airflow, Spark, Kafka, FastAPI, React, Superset, Power BI, scikit-learn, MLflow, Docker, AWS, Grafana

[LinkedIn](https://www.linkedin.com/in/g%C3%B6khan-elbistan-a81835189/) · [Kaggle](https://www.kaggle.com/gkhanelbistan) · [Hugging Face](https://huggingface.co/gkhnelbstn) · [ORCID](https://orcid.org/0000-0002-5492-3893)
