/** True on 2G, or with the browser's data saver on: nothing is fetched there before it is needed. */
export function isSlowConnection() {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } };
  return !!connection && (!!connection.saveData || /2g/.test(connection.effectiveType ?? ''));
}
