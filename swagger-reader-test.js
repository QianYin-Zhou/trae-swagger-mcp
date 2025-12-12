#!/usr/bin/env node
import path from 'path';
import { readJsonFile, parseSwaggerDocument } from './common.js';

// 命令行入口函数
function main() {
  try {
    // 获取文件的绝对路径
    const SWAGGER_FILE_PATH = path.resolve("swagger-doc.json");

    console.log(`正在读取Swagger文件: ${SWAGGER_FILE_PATH}`);
    console.log(`请稍等...\n`);

    // 读取并解析Swagger文件
    const swaggerJson = readJsonFile(SWAGGER_FILE_PATH);
    const summary = parseSwaggerDocument(swaggerJson);

    // 控制台打印解析结果
    console.log(summary);
  } catch (error) {
    console.error('错误:', error.message);
    process.exit(1);
  }
}

// 执行主函数
main();
