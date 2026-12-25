### Finding bad data in a report means finding it too late.

I'm Gökhan. I lead the data team at a logistics company in Türkiye, where I built the data warehouse from scratch. My first degree is in psychology and my master's is in data science, so I start with who will use the data and what they need to decide.

<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/pipeline-tall-dark.svg">
  <source media="(max-width: 600px)" srcset="assets/pipeline-tall-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="assets/pipeline-wide-dark.svg">
  <img src="assets/pipeline-wide-light.svg" width="100%" alt="Records flow from ERP, APIs, telemetry and files through raw, staging and checks to marts, then to reports, models and alerts. Bad records leave at the checks and go to quarantine.">
</picture>

### Projects

| | What it does, and what I measured |
|:--|:--|
| **[Bus telemetry lakehouse](https://github.com/gkhnelbstn/fleet-telemetry-lakehouse)** | Streams live Helsinki bus data through Kafka, Spark and Delta Lake. In a 25-minute sample, 79.3% of 7,261 departures were on time. |
| **[Incremental ETL benchmark](https://github.com/gkhnelbstn/incremental-etl-benchmark)** | Compares four ways to sync 5M rows. The watermark load took 4 s instead of 109 s, and left 10,125 rows wrong. |
| **[Safe bulk fixes](https://github.com/gkhnelbstn/safe-data-remediation)** | Runs bulk updates in PostgreSQL that can be undone. It fixed 293,147 rows in 4.0 s and rolled them back in 3.4 s, with the same table checksum as before. |
| **[Freight price ranges](https://github.com/gkhnelbstn/freight-price-prediction)** | Quotes a price range instead of one number. Average error is 41% lower than a per-kg rate card, though the rate card still wins on ocean freight. |
| **[Airflow 3 pipeline](https://github.com/gkhnelbstn/airflow3-elt-pipeline)** | Runs a [dbt warehouse](https://github.com/gkhnelbstn/dbt-postgres-warehouse-demo) of 94.6M NYC taxi trips. I fed it a corrupted month, and the quality gate stopped it before publishing. |
| **[Contract-driven data quality](https://github.com/gkhnelbstn/lightweight-data-platform)** | Turns data contracts into daily checks and keeps the results as a time series. PostgreSQL is the only database it needs. |

### Open source

When a tool I use has a bug, I send the fix upstream. Merged so far: [Apache Superset](https://github.com/apache/superset/pull/43821), [Apache SeaTunnel](https://github.com/apache/seatunnel/pull/12412) and [datacontract-cli](https://github.com/datacontract/datacontract-cli/pull/1619).

### Tools I use most

**Data platform:** Python, SQL, dbt, PostgreSQL, SQL Server, Airflow, Spark, Kafka<br>
**Quality and governance:** data contracts, Great Expectations, Soda Core, OpenMetadata<br>
**Analytics and ML:** Superset, Power BI, scikit-learn, XGBoost, MLflow<br>
**Running it:** Docker, GitHub Actions, AWS, Grafana, Prometheus

### Contact

[LinkedIn](https://www.linkedin.com/in/gkhnelbstn/) · [Email](mailto:gkhnelbstn@gmail.com) · [Kaggle](https://www.kaggle.com/gkhanelbistan) · [Hugging Face](https://huggingface.co/gkhnelbstn) · [ORCID](https://orcid.org/0000-0002-5492-3893)
