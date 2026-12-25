import { copyFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { randomBytes } from 'node:crypto';

if (existsSync('.env')) {
  console.log('Đã có .env, giữ nguyên cấu hình hiện tại.');
} else {
  // Tạo .env từ mẫu rồi điền mật khẩu quản trị ngẫu nhiên. Phần DB_* điền theo docs/02-du-lieu.md.
  copyFileSync('.env.example', '.env');
  const text = readFileSync('.env', 'utf8').replace(/^ADMIN_PASSWORD=.*$/m, 'ADMIN_PASSWORD=' + randomBytes(24).toString('base64url'));
  writeFileSync('.env', text, { mode: 0o600 });
  console.log('Đã tạo .env với mật khẩu quản trị ngẫu nhiên. Điền DB_PASSWORD rồi chạy npm run db:migrate.');
}
