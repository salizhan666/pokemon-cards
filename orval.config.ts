import { defineConfig } from 'orval';

export default defineConfig({
    pokemon: {
        input: './api.yaml',
        output: {
            target: './src/shared/api/generated',
            schemas: './src/shared/api/model',
            client: 'react-query',
            baseUrl: { getBaseUrlFromSpecification: true },
        },
    },
});
