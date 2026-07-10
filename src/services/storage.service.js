import { supabase } from '../lib/supabase';

const BUCKET_NAME = 'topic-images';

export const storageService = {
  /**
   * Uploads an image to Supabase Storage.
   * @param {File} file - The file to upload.
   * @returns {Promise<string>} - The public URL of the uploaded image.
   */
  async uploadImage(file) {
    if (!file) throw new Error('No file provided');

    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random().toString(36).substring(2, 15)}_${Date.now()}.${fileExt}`;
    const filePath = `${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(filePath, file);

    if (uploadError) {
      throw new Error(`Failed to upload image: ${uploadError.message}`);
    }

    const { data } = supabase.storage
      .from(BUCKET_NAME)
      .getPublicUrl(filePath);

    return data.publicUrl;
  },

  /**
   * Deletes an image from Supabase Storage using its public URL.
   * @param {string} publicUrl - The public URL of the image.
   */
  async deleteImage(publicUrl) {
    if (!publicUrl) return;

    try {
      // Extract the file path from the public URL
      const urlParts = publicUrl.split(`/${BUCKET_NAME}/`);
      if (urlParts.length !== 2) return;
      
      const filePath = urlParts[1];

      const { error } = await supabase.storage
        .from(BUCKET_NAME)
        .remove([filePath]);

      if (error) {
        console.error('Failed to delete old image:', error);
      }
    } catch (err) {
      console.error('Error during image deletion:', err);
    }
  }
};
