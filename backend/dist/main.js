"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.enableCors({
        origin: ['http://localhost:3000', 'http://localhost:3001'],
        credentials: true,
    });
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    }));
    const config = new swagger_1.DocumentBuilder()
        .setTitle('Sistema de Produtores Rurais API')
        .setDescription('API para gerenciamento de produtores rurais, fazendas e culturas')
        .setVersion('1.0')
        .addTag('producers', 'Operações relacionadas aos produtores rurais')
        .addTag('farms', 'Operações relacionadas às fazendas/propriedades')
        .addTag('crops', 'Operações relacionadas às culturas e safras')
        .addTag('analytics', 'Operações para dashboard e relatórios')
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('api/docs', app, document);
    const port = process.env.PORT || 3001;
    await app.listen(port);
    console.log(`API rodando em http://localhost:${port}`);
    console.log(`Documentação disponível em http://localhost:${port}/api/docs`);
}
bootstrap();
//# sourceMappingURL=main.js.map