/* ============================================================
   SparkleHome — Supabase Integration
   Projeto: sparklehome  |  Região: sa-east-1 (São Paulo)
   ============================================================ */

import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL  = 'https://ucttcwghckmczvdvwbwk.supabase.co';
const SUPABASE_KEY  = 'sb_publishable_d9cC79C2BluyWK2wtVEeAg_0nWE4taC';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

/* ── Helpers de UI ─────────────────────────────────────────── */
function showError(msg) {
  const el = document.getElementById('authError') || document.getElementById('formError');
  if (el) { el.textContent = msg; el.classList.remove('hidden'); }
  else     { alert(msg); }
}

function showSuccess(msg) {
  const el = document.getElementById('authSuccess') || document.getElementById('formSuccess');
  if (el) { el.textContent = msg; el.classList.remove('hidden'); }
}

function setLoading(btn, loading) {
  if (!btn) return;
  btn.disabled = loading;
  btn._original = btn._original || btn.innerHTML;
  btn.innerHTML = loading
    ? '<span class="spinner"></span> Aguarde...'
    : btn._original;
}

/* ── AUTH ──────────────────────────────────────────────────── */

/**
 * Registra novo usuário com email/senha e salva perfil
 */
export async function registerUser({ firstName, lastName, email, phone, password }) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { first_name: firstName, last_name: lastName, phone }
    }
  });
  if (error) throw error;
  return data;
}

/**
 * Faz login com email/senha
 */
export async function loginUser({ email, password }) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}

/**
 * Faz logout do usuário atual
 */
export async function logoutUser() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

/**
 * Retorna a sessão atual (ou null)
 */
export async function getSession() {
  const { data } = await supabase.auth.getSession();
  return data.session;
}

/**
 * Retorna o usuário logado (ou null)
 */
export async function getCurrentUser() {
  const { data } = await supabase.auth.getUser();
  return data.user || null;
}

/* ── BOOKINGS ──────────────────────────────────────────────── */

/**
 * Envia um agendamento de limpeza
 */
export async function submitBooking(formData) {
  const user = await getCurrentUser();

  const payload = {
    user_id:              user?.id ?? null,
    full_name:            formData.fullName,
    email:                formData.email,
    phone:                formData.phone,
    address:              formData.address,
    bedrooms:             formData.bedrooms,
    bathrooms:            formData.bathrooms,
    living_rooms:         formData.livingRooms,
    area_sqft:            formData.area ? parseInt(formData.area) : null,
    cleaning_type:        formData.cleaningType,
    special_instructions: formData.specialInstructions || null,
    photo_urls:           formData.photoUrls || [],
    clean_date:           formData.cleanDate,
    time_slot:            formData.timeSlot,
    additional_notes:     formData.additionalNotes || null,
    status:               'pending'
  };

  const { data, error } = await supabase
    .from('bookings')
    .insert(payload)
    .select('id')
    .single();

  if (error) throw error;
  return data;
}

/**
 * Busca os bookings do usuário logado
 */
export async function getUserBookings() {
  const { data, error } = await supabase
    .from('bookings')
    .select('*')
    .order('clean_date', { ascending: true });

  if (error) throw error;
  return data;
}

/* ── CANDIDATURAS ──────────────────────────────────────────── */

/**
 * Envia candidatura de emprego
 */
export async function submitJobApplication(formData) {
  const payload = {
    first_name:   formData.firstName,
    last_name:    formData.lastName,
    email:        formData.email,
    phone:        formData.phone,
    position:     formData.position,
    experience:   formData.experience,
    cover_letter: formData.coverLetter,
    resume_url:   formData.resumeUrl || null,
    status:       'received'
  };

  const { data, error } = await supabase
    .from('job_applications')
    .insert(payload)
    .select('id')
    .single();

  if (error) throw error;
  return data;
}

/* ── UPLOAD DE ARQUIVOS ────────────────────────────────────── */

/**
 * Faz upload de fotos para o storage do Supabase
 * Retorna array de URLs públicas
 */
export async function uploadPhotos(files) {
  const urls = [];
  for (const file of files) {
    const ext  = file.name.split('.').pop();
    const path = `bookings/${Date.now()}_${Math.random().toString(36).slice(2)}.${ext}`;

    const { error } = await supabase.storage
      .from('photos')
      .upload(path, file, { cacheControl: '3600', upsert: false });

    if (error) { console.warn('Upload falhou:', error.message); continue; }

    const { data } = supabase.storage.from('photos').getPublicUrl(path);
    urls.push(data.publicUrl);
  }
  return urls;
}

/**
 * Faz upload de currículo e retorna URL pública
 */
export async function uploadResume(file) {
  const ext  = file.name.split('.').pop();
  const path = `resumes/${Date.now()}_${Math.random().toString(36).slice(2)}.${ext}`;

  const { error } = await supabase.storage
    .from('resumes')
    .upload(path, file, { cacheControl: '3600', upsert: false });

  if (error) throw error;

  const { data } = supabase.storage.from('resumes').getPublicUrl(path);
  return data.publicUrl;
}

/* ── NAVBAR DINÂMICA ───────────────────────────────────────── */

/**
 * Atualiza o botão de Login/Logout na navbar conforme sessão
 */
export async function updateNavbarAuth() {
  const user = await getCurrentUser();
  const loginLinks = document.querySelectorAll('a[href="login.html"]');

  loginLinks.forEach(link => {
    if (user) {
      link.textContent = 'Sair';
      link.href        = '#';
      link.addEventListener('click', async (e) => {
        e.preventDefault();
        await logoutUser();
        window.location.reload();
      });
    } else {
      link.textContent = 'Login';
      link.href        = 'login.html';
    }
  });
}

/* Exporta helpers de UI para uso nas páginas */
export { showError, showSuccess, setLoading };
