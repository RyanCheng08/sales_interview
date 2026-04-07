/*
 * @Author: kai kaizh08@126.com
 * @Date: 2026-04-07 16:11:44
 * @LastEditors: kai kaizh08@126.com
 * @LastEditTime: 2026-04-07 17:07:46
 * @FilePath: \street-dance-interview\vite.config.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/sales_interview/'
})
