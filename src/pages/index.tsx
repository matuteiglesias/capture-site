import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

export default function Home(): React.ReactElement {
  return (
    <Layout
      title="Speech Capture Framework"
      description="A compact framework for turning live human cognition into usable artifacts."
    >
      <main style={{maxWidth: 900, margin: '0 auto', padding: '3rem 1.25rem'}}>
        <h1>Speech Capture Framework</h1>
        <p>
          A compact framework for turning live human cognition into usable
          artifacts through structured capture, lane-based processing, and
          selective preservation.
        </p>

        <h2>Who this site is for</h2>
        <ul>
          <li><strong>New visitors:</strong> to understand what this framework is and how to navigate it.</li>
          <li><strong>Internal operators:</strong> to route captures quickly and produce the right artifacts.</li>
          <li><strong>AI assistants:</strong> to follow a stable vocabulary and consistent processing logic.</li>
        </ul>

        <h2>Core model</h2>
        <p>Human -&gt; Capture -&gt; Lane / Thread -&gt; Artifact -&gt; Reuse</p>

        <h2>What this site is</h2>
        <ul>
          <li>A compact operating model</li>
          <li>A routing aid for live captures</li>
          <li>A reference surface for humans and assistants</li>
        </ul>

        <h2>What this site is not</h2>
        <ul>
          <li>Not a generic productivity system</li>
          <li>Not a personal diary</li>
          <li>Not a full application</li>
        </ul>

        <h2>Start here</h2>
        <ul>
          <li><Link to="/docs/overview">Overview</Link></li>
          <li><Link to="/docs/core-principles">Core Principles</Link></li>
          <li><Link to="/docs/capture-modes">Capture Modes</Link></li>
          <li><Link to="/docs/quick-routing">Quick Routing</Link></li>
          <li><Link to="/docs/templates">Templates</Link></li>
        </ul>
      </main>
    </Layout>
  );
}
