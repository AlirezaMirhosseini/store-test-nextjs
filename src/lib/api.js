const API_BASE_URL = 'https://tolidatmelli.com/api/v1';

/**
 * دریافت لیست تمام فروشگاه‌ها
 * @param {number} page - شماره صفحه (پیش‌فرض: 1)
 * @param {number} perPage - تعداد آیتم در هر صفحه (پیش‌فرض: 10)
 * @returns {Promise} - داده‌های فروشگاه‌ها
 */
export async function getShops(page = 1, perPage = 100) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/shops?page=${page}&per_page=${perPage}`,
      {
        cache: 'no-store', // برای دریافت داده‌های جدید همیشه
        // یا می‌تونی از این استفاده کنی برای cache کردن:
        // next: { revalidate: 3600 } // هر ساعت یکبار refresh
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    
    if (result.ok && result.data) {
      return {
        shops: result.data,
        meta: result.meta
      };
    } else {
      throw new Error('Invalid API response format');
    }
  } catch (error) {
    console.error('Error fetching shops:', error);
    throw error;
  }
}

/**
 * دریافت اطلاعات یک فروشگاه با ID
 * @param {number} id - شناسه فروشگاه
 * @returns {Promise} - اطلاعات فروشگاه
 */
export async function getShopById(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/shops/${id}`, {
      cache: 'no-store'
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    
    if (result.ok && result.data) {
      return result.data;
    } else {
      throw new Error('Invalid API response format');
    }
  } catch (error) {
    console.error('Error fetching shop:', error);
    throw error;
  }
}

/**
 * تبدیل URL عکس به فرمت کامل
 * @param {number|null} photoId - شناسه عکس
 * @returns {string} - URL کامل عکس
 */
export function getPhotoUrl(photoId) {
  if (!photoId) {
    return 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=600';
  }
  return `https://tolidatmelli.com/storage/photos/${photoId}`;
}