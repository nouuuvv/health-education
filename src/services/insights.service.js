import { supabase } from '../lib/supabase';

export const insightsService = {
  // CRUD Operations
  async getInsights() {
    const { data, error } = await supabase
      .from('daily_insights')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  async getInsightById(id) {
    const { data, error } = await supabase
      .from('daily_insights')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  },

  async createInsight(insightData) {
    const { data, error } = await supabase
      .from('daily_insights')
      .insert([insightData])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async updateInsight(id, insightData) {
    const { data, error } = await supabase
      .from('daily_insights')
      .update(insightData)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async deleteInsight(id) {
    const { error } = await supabase
      .from('daily_insights')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
    return true;
  }
};
