import { Component, type ReactNode } from 'react';

/**
 * Shows `fallback` if a part fetched on use can't be fetched (offline, or a tab left open while the site was updated),
 * so the rest of the page carries on.
 */
export class LoadGuard extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError = () => ({ failed: true });
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
