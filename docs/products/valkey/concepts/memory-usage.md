---
title: Memory management and persistence in Aiven for Valkey™
sidebar_label: Memory management
---

import RelatedPages from "@site/src/components/RelatedPages";
import OutOfMemory from "@site/static/includes/out-of-memory-condition.md";

Learn how Aiven for Valkey™ addresses the challenges of high memory usage and high change rate. Discover how it implements robust memory management and persistence strategies.

Aiven for Valkey™ functions primarily as a database cache. Data fetched from a database
is stored in the caching system. Subsequent queries with the same parameters first check
this cache, bypassing the need for a repeat database query. This efficiency can lead to
challenges such as increased memory usage and frequent data changes, which
Aiven for Valkey is specifically designed to manage.

## Data eviction policy in Aiven for Valkey

Data eviction policy is one of the most important caching settings and it
is available in the Aiven Console.

Aiven for Valkey sets the [`maxmemory`](#service-memory-limits) config, which
determines the maximum amount of data that can be stored. The data eviction
policy specifies what happens when this limit is reached. By default, all
Aiven for Valkey services have the eviction policy set to *No eviction*. If you
continue storing data without removing anything, write operations fail once the
maximum memory is reached.

When data is consumed at a rate similar to how it is written, it is acceptable to use
the current eviction policy. However, for other use cases, it is better to use
the `allkeys-lru` eviction policy. This policy starts dropping the old keys based on
the least recently used strategy when `maxmemory` is reached. Another way to handle
the situation is to drop random keys.

:::note[Note]
If you continue to write data, you will eventually reach the `maxmemory` limit, regardless
of the eviction policy you use.
:::

## High memory and high change rate behavior

For most service plans, Aiven sets `maxmemory` to 70% of the usable RAM by
default. Usable RAM is the smaller of the RAM remaining after management
overhead and the RAM listed for the plan.

For plans with a default `maxmemory` percentage of 70%, enabling
[forkless save](#forkless-save) increases the percentage to 80%.

For more information about how Aiven calculates `maxmemory` and an example of
how management overhead affects smaller plans, see
[Service memory limits](#service-memory-limits).

The RAM that Aiven doesn't assign to `maxmemory` gives Valkey room for
temporary increases in memory use. When forkless save is off, the primary process
forks in two cases:

- When a new Valkey replica connects to the primary, the service process on the primary
  node forks and creates an RDB snapshot, which is streamed to the new Valkey replica
  node.
- A similar forking process occurs when the state of the Valkey service is persisted to
  disk, which for Aiven for Valkey happens **every 10 minutes by default**.

:::tip[Tip]

- To reduce snapshot frequency, set `frequent_snapshots=false`.
- To disable persistence, set `valkey_persistence=off`.

:::

:::note[Note]
When a fork occurs, all memory pages of the new process are identical to
the parent and do not consume extra memory. However, any changes in the parent process
cause the memory configurations to diverge, increasing actual memory allocation.

**Example**

If the forked process took 4 minutes to write the RDB snapshot to disk, with new data
written at 5 megabytes per second, the system memory usage can increase by approximately
1.2 gigabytes during that time.
:::

When Valkey forks for a backup or full replica synchronization, the amount of
data in memory affects how long the operation takes. The longer the operation
takes, the more memory pages can change as the primary processes writes.
Aiven reserves additional memory for these changes to reduce the risk of
swapping.
If memory usage exceeds the available memory to the extent that a swap is required,
the node may become unresponsive and require replacement.

In scenarios involving on-disk persistence, the child process attempts to dump
all its memory onto the disk. If the parent process undergoes significant changes and
uses up available RAM, it may force the child process to swap unfinished memory pages
to disk. This transition makes the child process more I/O bound and further slows its
operation. Increased divergence from the parent process results in more frequent swapping,
further slowing the process. In such cases, the node is limited to writing and reading
from swap memory.

The rate at which data can be written is influenced by the size of the data values
and the specifics of the Aiven plan.

:::tip[Tip]
When forkless save is disabled, writing at about 5 megabytes per second is
manageable in most situations. However, attempting to write at about 50 megabytes
per second is likely to lead to failures, particularly when memory usage
approaches the allowed maximum or during the initialization of a new node.
:::

## Forkless save

Forkless save lets Valkey take RDB snapshots and send a full copy of the dataset
to a replica without forking the primary process. This avoids the fork pause and
the copy-on-write memory spike as data changes.

For plans with a default `maxmemory` percentage of 70%, turning on forkless save
raises the percentage to 80%. This gives your dataset more room on the same service plan.
Forkless save is off by default.

For more information about how Aiven calculates `maxmemory`, see
[Service memory limits](#service-memory-limits).

When you turn on forkless save, Aiven turns off replication compression and
dual-channel replication so that full replica synchronizations can run without
forking.

### Performance considerations

A forkless snapshot can take longer than a snapshot that uses forking. In a
Valkey 9.2 benchmark with a 1.6 GB dataset under a steady write load, the
snapshot took 7.9 seconds without forking and 6.1 seconds with forking. During
the forkless save, write throughput was lower and 99th-percentile write latency
was higher.

If your application writes to a large key that Valkey hasn't saved yet, the write
can stall until Valkey finishes saving that key.

Test forkless save with your application's key sizes and write workload before
turning it on in production.

For requirements and configuration instructions, see
[Configure forkless save](/docs/products/valkey/howto/configure-forkless-save).

## Initial synchronization

During system upgrades or in a high-availability setup in case of node failure,
a new Valkey replica node needs to be synchronized with the current primary. The new
node starts with an empty state, connects to the primary, and requests a full copy of
its current state. After receiving this copy, the new node begins following the
replication stream from the primary to achieve complete synchronization.

By default, the replica client output buffer limit is 10% of `maxmemory`.
During initial synchronization, Aiven increases the limit to at least 20%
of `maxmemory` if it can determine the primary node's memory usage.
Otherwise, the limit remains at 10%.

If the volume of changes during the initial sync exceeds the replica client output
buffer limit, the primary node logs `Client [...] scheduled to be closed ASAP for
overcoming of output buffer limits.` The replica is disconnected, the buffer is
cleared, and the replication process starts from scratch.

:::tip[Tip]
At a write rate of 5 megabytes per second, approximately 1.8 gigabytes of
changes accumulate during a six-minute synchronization. Higher write rates
can exhaust the replica client output buffer and cause synchronization to fail.
Increasing the buffer limit can help accommodate higher write rates.
:::

## Manage write rates to avoid memory failures

Aiven does not impose a rate limit on traffic for Valkey services because limiting only
relevant write operations would require a specialized proxy, and restricting all traffic
can negatively impact non-write operations.

Rate limiting might be considered in the future, but for now, it is advisable to manage
your workloads carefully and keep write rates moderate to prevent node failures due to
excessive memory usage or challenges in initializing new nodes.

:::note[Note]
If you frequently need to write large volumes of data, contact Aiven support to
discuss service configuration options that can accommodate your needs.
:::

## Memory fragmentation and active defragmentation

As keys are written, updated, and deleted, the memory allocator can end up with data
spread across sparsely used memory pages. This fragmentation increases the memory a
service uses beyond the size of the data it stores, and it tends to grow on
long-running services with a high rate of change.

To reduce fragmentation, enable the **Active memory defragmentation**
(`valkey_activedefrag`) advanced configuration option. When enabled, Valkey relocates
objects off sparsely used memory pages and returns the freed memory to the operating
system.

:::note[Note]
Active memory defragmentation is disabled by default. It runs on the main thread and
consumes CPU, so it can increase latency under load.
:::

For the full list of configuration options, including `valkey_activedefrag`, see
[Advanced parameters for Aiven for Valkey™](/docs/products/valkey/reference/advanced-params).

## Service memory limits

The memory available for your Valkey data depends on the service plan, cloud
provider, and machine type.

Aiven reserves 350 MiB of RAM per node for the operating system and service
management, including monitoring, logging, and backups. This management
overhead is fixed regardless of node size.

To calculate `maxmemory`, Aiven applies a percentage to the smaller of the
following values:

- The RAM reported by the operating system minus the 350 MiB management overhead.
- The RAM listed for the service plan.

For most service plans, the default percentage is 70%. The remaining 30%
accommodates temporary increases in memory use, particularly when Valkey forks
to take a snapshot.

For plans with a default `maxmemory` percentage of 70%, enabling
[forkless save](#forkless-save) increases the percentage to 80%. Valkey still
needs room for replication buffers and memory fragmentation.

The [free tier](/docs/products/valkey/concepts/valkey-free-tier) uses a default
percentage of 50%.

Multi-node services also reserve 5% for the replication backlog.

Optional components, service integrations, connection pools, and plugins can
use additional memory. If a node runs low on memory, backups and monitoring
can fail. For details, see [Out of memory conditions](#out-of-memory-conditions).

### Management overhead by plan size

Fixed management overhead takes a larger percentage of RAM on smaller nodes,
leaving proportionally less memory for your data.

The following table shows the percentage of plan RAM that Aiven reserves for
management overhead.

| Plan RAM per node | Management overhead | Percentage of plan RAM |
|---|---:|---:|
| 1 GiB | 350 MiB | 34.2% |
| 2 GiB | 350 MiB | 17.1% |
| 4 GiB | 350 MiB | 8.5% |
| 32 GiB | 350 MiB | 1.1% |

### Memory allocation on a 1 GiB node

The RAM reported by the operating system can be lower than the RAM listed for
the service plan, depending on the cloud provider and machine type.

The following example shows how Aiven calculates `maxmemory` for a 1 GiB service
plan with a default memory percentage of 70% and forkless save disabled.

| Memory allocation | Amount |
|---|---:|
| RAM listed for the plan | 1 GiB (1,024 MiB) |
| RAM reported by the operating system | 877 MiB |
| Management overhead | 350 MiB |
| RAM remaining after management overhead | 527 MiB |
| Estimated `maxmemory` (70% of 527 MiB) | Approximately 369 MiB |

In this example, the RAM remaining after management overhead is lower than the
plan RAM, so Aiven uses 527 MiB to calculate `maxmemory`. The resulting limit
is approximately 36% of the RAM listed for the plan. The actual limit can vary
by cloud provider and machine type.

If the RAM remaining after management overhead exceeds the RAM listed for the
plan, Aiven uses the plan RAM to calculate `maxmemory`.

For example, a 1 GiB plan on a node that reports 4 GiB of RAM has an estimated
`maxmemory` of 717 MiB (70% of 1 GiB).

When you choose a service plan, account for management overhead and the memory
Valkey requires for its operations.

### Check the memory limit of your service

To check the total RAM and configured memory limit for your service,
[connect with `valkey-cli`](/docs/products/valkey/howto/connect-valkey-cli)
and run the following command:

```text
INFO memory
```

Check the following fields in the output:

- `total_system_memory_human`: Total RAM reported by the operating system.
- `maxmemory_human`: Configured memory limit for Valkey.

In the following example, the operating system reports approximately 1.90 GiB
of RAM, and the configured memory limit is 1.09 GiB.

```text
maxmemory:1172307968
maxmemory_human:1.09G
total_system_memory:2042642432
total_system_memory_human:1.90G
```

For more information, see the [Valkey `INFO` command](https://valkey.io/commands/info/).

## Out of memory conditions

<OutOfMemory/>

<RelatedPages/>

- [Change the service plan](/docs/products/valkey/howto/change-service-plan)
- [Advanced parameters for Aiven for Valkey™](/docs/products/valkey/reference/advanced-params)
