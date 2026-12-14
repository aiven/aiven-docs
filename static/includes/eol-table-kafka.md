Aiven for Apache Kafka versions reach EOL one year after they become available on the
Aiven Platform.

Aiven for Apache Kafka® MirrorMaker 2 versions have the same dates as the matching
Aiven for Apache Kafka versions. For more information, see
[Upgrade the MirrorMaker 2 version](/docs/products/kafka/kafka-mirrormaker/howto/upgrade-version).

Aiven for Apache Kafka® Connect versions have the same dates as the matching
Aiven for Apache Kafka versions. Kafka Connect does not support every version in
this table. For more information, see
[Upgrade the Kafka Connect version](/docs/products/kafka/kafka-connect/howto/upgrade-version).

| Version | Aiven EOL  | Service creation supported until | Service creation supported from |
| ------- | ---------- | -------------------------------- | ------------------------------- |
| 3.8.x   | 2026-09-30 | 2026-06-30                       | 2024-09-06                      |
| 3.9.x   | 2027-09-30 | 2027-06-30                       | 2025-03-20                      |
| 4.0.x   | 2026-09-18 | 2026-06-18                       | 2025-09-18                      |
| 4.1.x   | 2027-01-31 | 2026-09-10                       | 2025-12-10                      |
| 4.2.x   | 2027-06-15 | 2027-03-15                       | 2026-06-15                      |
| 4.3.x   | 2027-09-25 | 2027-06-25                       | 2026-09-25                      |

:::note
Apache Kafka 3.8 is the last version that supports ZooKeeper.

Starting with Apache Kafka 3.9, Aiven for Apache Kafka uses KRaft (Kafka Raft) to manage
metadata and controllers instead of ZooKeeper. For details about the migration process
and rollout limitations, see:

- [KRaft in Aiven for Apache Kafka®](/docs/products/kafka/concepts/kraft-mode)
- [Transitioning to KRaft](/docs/products/kafka/concepts/upgrade-procedure#transitioning-to-kraft)

To support the transition to KRaft, Aiven supports Apache Kafka 3.8 until the EOL date
shown in the table. The EOL date already includes the extended support period.
:::
