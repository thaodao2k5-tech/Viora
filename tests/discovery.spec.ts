import { expect, test } from '@playwright/test';

test('global search accepts Vietnamese without accents, keyboard selection and Escape', async ({ page }) => {
  await page.goto('/san-pham');
  const trigger = page.getByRole('button', { name: 'Tìm kiếm', exact: true });
  await trigger.click();
  const modal = page.getByRole('dialog', { name: /Tìm kiếm/ });
  const field = modal.getByRole('textbox');
  await expect(field).toBeFocused();
  await field.fill('hop qua tet 2027');
  await modal.getByRole('button', { name: 'Hộp quà (6)' }).click();
  await field.focus();
  await field.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await expect(modal.getByRole('button', { name: /COMBO 02/ })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/hop-qua\/combo-2$/);
  await expect(page.getByRole('dialog', { name: /Bếp Ấm Vị Ngon/i })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page).toHaveURL(/\/hop-qua$/);
  await page.keyboard.press('Control+k');
  await expect(field).toHaveValue('');
  await field.press('Escape');
  await expect(modal).toBeHidden();
  await trigger.click();
  await field.fill('dau gac ep lanh');
  await field.press('Enter');
  await expect(page).toHaveURL(/\/san-pham\/dau-gac-ep-lanh$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/hop-qua$/);
});

test('recipe bookmarks survive reload, filtering and removal on the saved page', async ({ page }) => {
  await page.goto('/cong-thuc');
  await page.getByRole('textbox', { name: 'Tìm công thức' }).fill('chao tom');
  await page.getByRole('button', { name: /^Lưu công thức Cháo tôm/i }).click();
  await page.getByRole('button', { name: 'Công thức đã lưu (1)' }).click();
  await expect(page).toHaveURL(/\/da-luu$/);
  await page.reload();
  const remove = page.getByRole('button', { name: /^Bỏ lưu công thức Cháo tôm/i });
  await expect(remove).toBeVisible();
  const search = page.getByRole('textbox', { name: 'Tìm công thức' });
  await search.fill('xoi');
  await expect(page.getByRole('heading', { name: 'Không tìm thấy công thức' })).toBeVisible();
  await search.clear();
  await remove.click();
  await expect(page.getByRole('heading', { name: 'Bạn chưa lưu công thức nào' })).toBeVisible();
  await page.getByRole('button', { name: 'Khám phá công thức ngay' }).click();
  await expect(page).toHaveURL(/\/cong-thuc$/);
});

test('assistant keeps the product and recipe context when opening consultation', async ({ page }) => {
  await page.goto('/san-pham/dau-gac-ep-lanh');
  await page.getByRole('button', { name: 'Gợi ý món ngon' }).click();
  const chat = page.getByRole('dialog', { name: 'Trợ lý VIORA' });
  await chat.getByRole('button', { name: 'Cháo tôm hạt sen dầu gấc', exact: true }).click();
  await expect(chat).toContainText('Nấu hạt sen thật mềm');
  await chat.getByRole('button', { name: 'Xem công thức', exact: true }).click();
  await expect(page).toHaveURL(/\/cong-thuc\/chao-tom-hat-sen-dau-gac$/);
  await expect(chat).toBeHidden();
  await page.reload();
  await page.getByRole('button', { name: 'Hỏi Trợ lý VIORA' }).click();
  await expect(chat).toContainText('Nấu hạt sen thật mềm');
  const input = chat.getByRole('textbox');
  await input.fill('cach mua hang');
  await input.press('Enter');
  await expect(chat).toContainText('nhắn tin qua Zalo');
  await chat.getByRole('button', { name: 'Mở trang liên hệ' }).last().click();
  await expect(page).toHaveURL(/\/lien-he\?san-pham=dau-gac-ep-lanh$/);
  await expect(chat).toBeHidden();
});

test('business gift consultations leave the gift listing instead of looping', async ({ page }) => {
  await page.goto('/hoi-dap');
  await page.getByRole('button', { name: 'Mở Trợ lý VIORA' }).click();
  const chat = page.getByRole('dialog', { name: 'Trợ lý VIORA' });
  await chat.getByRole('button', { name: 'Hộp quà Tết 2027' }).click();
  await chat.getByRole('button', { name: 'Tư vấn quà Tết doanh nghiệp' }).click();
  await expect(chat).toContainText('ghi thêm số lượng');
  await chat.getByRole('button', { name: 'Mở trang liên hệ' }).last().click();
  await expect(page).toHaveURL(/\/lien-he$/);
});
