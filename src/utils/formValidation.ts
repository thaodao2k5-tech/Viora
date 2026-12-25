import { ConsultationFormData } from '../types';

export interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  agreedToPolicy?: string;
}

export function validateConsultationForm(data: ConsultationFormData): {
  isValid: boolean;
  errors: FormErrors;
} {
  const errors: FormErrors = {};

  // 1. Họ tên
  if (!data.fullName || !data.fullName.trim()) {
    errors.fullName = 'Vui lòng nhập họ và tên của bạn.';
  } else if (data.fullName.trim().length < 2) {
    errors.fullName = 'Họ và tên phải có tối thiểu 2 ký tự.';
  }

  // 2. Số điện thoại (bắt buộc, định dạng Việt Nam)
  const phoneClean = (data.phone || '').trim().replace(/[\s.-]/g, '');
  const vnPhoneRegex = /^(0|\+84)(3|5|7|8|9)[0-9]{8}$/;
  if (!phoneClean) {
    errors.phone = 'Vui lòng nhập số điện thoại để VIORA liên hệ tư vấn.';
  } else if (!vnPhoneRegex.test(phoneClean)) {
    errors.phone = 'Số điện thoại không đúng định dạng (Ví dụ: 0912 345 678).';
  }

  // 3. Email (không bắt buộc, nếu nhập thì kiểm tra)
  if (data.email && data.email.trim()) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email.trim())) {
      errors.email = 'Địa chỉ email không hợp lệ (Ví dụ: ban@gmail.com).';
    }
  }

  // 4. Đồng ý điều khoản
  if (!data.agreedToPolicy) {
    errors.agreedToPolicy =
      'Vui lòng xác nhận đồng ý để VIORA sử dụng thông tin đã cung cấp nhằm liên hệ tư vấn.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
