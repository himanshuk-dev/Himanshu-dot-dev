const original = process.env.PUBLIC_URL;
afterEach(() => { if (original === undefined) delete process.env.PUBLIC_URL; else process.env.PUBLIC_URL = original; jest.resetModules(); });
test.each(['', '/Himanshu-dot-dev', 'https://example.com/Himanshu-dot-dev/'])('deployment links respect PUBLIC_URL %s', value => {
  process.env.PUBLIC_URL = value;
  jest.resetModules();
  const { deploymentBase, withDeploymentPath } = require('./siteMeta');
  const prefix = value ? '/Himanshu-dot-dev' : '';
  expect(deploymentBase).toBe(prefix);
  expect(withDeploymentPath('/v1/resume')).toBe(`${prefix}/v1/resume`);
  expect(withDeploymentPath('#assistant-main')).toBe('#assistant-main');
  expect(withDeploymentPath('https://example.com')).toBe('https://example.com');
  expect(withDeploymentPath('//example.com')).toBe('//example.com');
});
