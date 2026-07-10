import { supabase } from '../lib/supabase';

export const topicsService = {
  // Dashboard stats
  async getDashboardStats() {
    try {
      const { count, error } = await supabase
        .from('topics')
        .select('*', { count: 'exact', head: true });

      if (error) throw error;
      
      const { data: latest } = await supabase
        .from('topics')
        .select('updated_at')
        .order('updated_at', { ascending: false })
        .limit(1);

      return {
        totalTopics: count || 0,
        latestUpdate: latest && latest.length > 0 ? latest[0].updated_at : null
      };
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      return { totalTopics: 0, latestUpdate: null };
    }
  },

  // CRUD Operations
  async getTopics() {
    const { data, error } = await supabase
      .from('topics')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  async getTopicById(id) {
    const { data, error } = await supabase
      .from('topics')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  },

  async getTopicBySlug(slug) {
    const { data, error } = await supabase
      .from('topics')
      .select('*')
      .eq('slug', slug)
      .single();
    
    if (error && error.code !== 'PGRST116') throw error; // PGRST116 is no rows returned
    return data || null;
  },

  async createTopic(topicData) {
    const { data, error } = await supabase
      .from('topics')
      .insert([topicData])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async updateTopic(id, topicData) {
    const { data, error } = await supabase
      .from('topics')
      .update(topicData)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async deleteTopic(id) {
    const { error } = await supabase
      .from('topics')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
    return true;
  }
};
