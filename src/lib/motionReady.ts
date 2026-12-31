let ready = false;

/** Called once the animation engine has loaded (components/Providers.tsx). */
export const motionLoaded = () => {
  ready = true;
};

/** Where an element animates in from; nowhere until the engine is there, so what a visitor opens never waits for it. */
export const from = <T>(start: T): T | false => (ready ? start : false);
