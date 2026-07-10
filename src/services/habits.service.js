import { supabase } from '../lib/supabase';

export const habitsService = {
  // CRUD Operations
  async getHabits() {
    const { data, error } = await supabase
      .from('daily_habits')
      .select('*')
      .order('time_label', { ascending: true }); // Assuming sort chronologically by time label works for simple formats.
    
    if (error) throw error;
    return data;
  },

  async getHabitById(id) {
    const { data, error } = await supabase
      .from('daily_habits')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  },

  async createHabit(habitData) {
    const { data, error } = await supabase
      .from('daily_habits')
      .insert([habitData])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async updateHabit(id, habitData) {
    const { data, error } = await supabase
      .from('daily_habits')
      .update(habitData)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async deleteHabit(id) {
    const { error } = await supabase
      .from('daily_habits')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
    return true;
  }
};
