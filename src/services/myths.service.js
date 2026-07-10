import { supabase } from '../lib/supabase';

export const mythsService = {
  // CRUD Operations
  async getMyths() {
    const { data, error } = await supabase
      .from('myth_facts')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  async getMythById(id) {
    const { data, error } = await supabase
      .from('myth_facts')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  },

  async createMyth(mythData) {
    const { data, error } = await supabase
      .from('myth_facts')
      .insert([mythData])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async updateMyth(id, mythData) {
    const { data, error } = await supabase
      .from('myth_facts')
      .update(mythData)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async deleteMyth(id) {
    const { error } = await supabase
      .from('myth_facts')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
    return true;
  }
};
