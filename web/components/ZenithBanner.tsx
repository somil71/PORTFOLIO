export const deploymentStages = [
  ['Queued', 'Choose a Git repository or local folder as the deployment source.'],
  ['Building', 'Detect the application type and build a Docker image. Existing Dockerfiles are used as supplied.'],
  ['Starting', 'Start the application container on the host machine.'],
  ['Switching', 'Update the reverse-proxy route through the Caddy admin API.'],
  ['Live', 'Expose the running application through a Cloudflare Quick Tunnel HTTPS URL.'],
];

export default function ZenithBanner({ stage = 0 }: { stage?: number }) {
  return (
    <div className="cover zenith-banner" role="img" aria-label={`Zenith self-hosted deployment pipeline illustration. Highlighted stage ${deploymentStages[stage][0]}.`}>
      <div className="zenith-composition">
      <div className="zenith-heading"><strong>ZENITH</strong><span>Your hardware.<br />Your deployments.</span></div>
      <div className="zenith-rig" aria-hidden="true">
        <div className="zenith-host"><span>YOUR MACHINE</span><div className="zenith-rack"><i><b />Rust daemon</i><i><b />Docker engine</i><i><b />Caddy routes</i></div><small>Self-hosted compute</small></div>
        <div className="zenith-stages">{deploymentStages.map(([label], index) => <div className={index === stage ? 'zenith-stage-active' : ''} key={label}><i />{label}</div>)}</div>
      </div>
      <div className="zenith-caption"><span>GIT / LOCAL SOURCE → PUBLIC HTTPS</span><small>Illustrated deployment flow</small></div>
      </div>
    </div>
  );
}
