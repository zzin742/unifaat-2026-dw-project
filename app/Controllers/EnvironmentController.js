import fs from 'node:fs/promises';
import path from 'node:path';
import CONSTANTS from '../../bootstrap/config.js';

export default async function EnvironmentController(request, response) {

    /** TF 10 - Codar aqui */

    const isDocker = process.env.IS_DOCKER === 'true';
    const environment = isDocker ? 'docker' : 'local';

    const databaseHost = process.env.POSTGRES_HOST;
    const databasePort = Number(process.env.POSTGRES_PORT);

    const webHost = isDocker ? 'nodeweb_host' : 'localhost';
    const webPort = isDocker ? 8080 : Number(process.env.NODE_WEB_PORT);

    return response.status(200).json({
        environment,
        database: {
            host: databaseHost,
            port: databasePort,
        },
        web: {
            host: webHost,
            port: webPort,
        },
    });
}
