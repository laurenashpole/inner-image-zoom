import IntegrationsView from '../components/integrations/IntegrationsView';
import Shell from '../components/layout/Shell';

export const metadata = {
  title: 'Inner Image Zoom | Integrations',
};

const Integrations = () => (
  <Shell activeLink="integrations">
    <IntegrationsView />
  </Shell>
);

export default Integrations;
