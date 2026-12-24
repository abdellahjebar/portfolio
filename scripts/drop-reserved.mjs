// After the build (decision 0032): with nothing published, the entry route is given one address that no name can take,
// `/en/writing/_/`, because a static export refuses a route with no page. Its folder is removed here, so that address
// answers 404 like any other unknown one.
import { rmSync } from 'node:fs';

rmSync('out/en/writing/_', { recursive: true, force: true });
