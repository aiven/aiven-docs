import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';
import Link from '@docusaurus/Link';

export type HomeFeatureAccent =
  | 'deepBlue'
  | 'lightBlue'
  | 'purple'
  | 'yellow'
  | 'red'
  | 'orange'
  | 'teal';

export type FeatureItem = {
  title: string;
  Svg: React.ComponentType<React.ComponentProps<'svg'>>;
  description: JSX.Element;
  to: string;
  accent: HomeFeatureAccent;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Get started',
    Svg: require('@site/static/images/icons/home/rocket.svg').default,
    to: '/docs/get-started',
    accent: 'deepBlue',
    description: <>Guides for getting set up on the Aiven Platform.</>,
  },
  {
    title: 'Managed services',
    Svg: require('@site/static/images/icons/home/database.svg').default,
    to: '/docs/products/services',
    accent: 'lightBlue',
    description: (
      <>Discover Aiven's managed data services and how to set them up.</>
    ),
  },
  {
    title: 'Runtime applications',
    Svg: require('@site/static/images/icons/home/console.svg').default,
    to: '/docs/products/runtime',
    accent: 'purple',
    description: (
      <>Run stateless apps within your existing Aiven project infrastructure.</>
    ),
  },
  {
    title: 'Aiven dev tools',
    Svg: require('@site/static/images/icons/home/tool.svg').default,
    to: '/docs/tools',
    accent: 'yellow',
    description: (
      <>
        Manage your Aiven infrastructure with the Aiven API, MCP, Terraform
        Provider, Kubernetes Operator, or CLI.
      </>
    ),
  },
  {
    title: 'Integrations',
    Svg: require('@site/static/images/icons/home/integrations.svg').default,
    to: '/docs/platform/concepts/service-integration',
    accent: 'red',
    description: (
      <>Integrate Aiven services, and connect to external systems and tools.</>
    ),
  },
  {
    title: 'Managed Agents',
    Svg: require('@site/static/images/icons/home/dataflow-03.svg').default,
    to: '/docs/tools/agents',
    accent: 'orange',
    description: <>Create and run AI agents directly on the Aiven Platform.</>,
  },
];

export function Feature({title, Svg, description, to, accent}: FeatureItem) {
  return (
    <div className={clsx('col', styles.feature)}>
      <Link to={to}>
        <div className={styles.titleContainer}>
          <Heading as="h3">{title}</Heading>
        </div>
        <div className={styles.bodyContainer}>
          <div className={styles.logo} data-home-feature-accent={accent}>
            <Svg
              className={styles.featureSvg}
              aria-hidden="true"
              focusable="false"
            />
          </div>
          <div className={styles.body}>
            <p>{description}</p>
          </div>
        </div>
      </Link>
    </div>
  );
}

export default function HomepageFeatures(): JSX.Element {
  return (
    <section>
      <div className={styles.features}>
        {FeatureList.map((props, idx) => (
          <Feature key={idx} {...props} />
        ))}
      </div>
    </section>
  );
}
