import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: [
      "http://localhost:3011",
      "http://localhost:3012",
      "http://localhost:3013",
    ],
  });
  await app.listen(Number(process.env.PORT ?? 4010), "0.0.0.0");
}

bootstrap();
