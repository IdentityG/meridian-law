export const serviceSlugs = ['corporate-commercial','dispute-resolution','employment','real-estate','intellectual-property','private-client'] as const;
export const articleSlugs = ['before-signing-a-contract','preparing-for-consultation','managing-business-disputes'] as const;
export const staticPaths = ['about','practice','approach','insights','contact','profile','privacy', ...serviceSlugs.map(s=>`practice/${s}`), ...articleSlugs.map(s=>`insights/${s}`)];
export const validPath = (path: string) => staticPaths.includes(path);
