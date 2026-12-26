<script setup lang="ts">
import { siteContent } from '~/content/site'
import type { Enquiry } from '~/composables/useWhatsApp'

const selected = useState<string>('selected-programme', () => '')
const form = reactive<Enquiry>({ parent: '', email: '', phone: '', child: '', programme: '', className: '', information: '' })
const touched = reactive<Record<string, boolean>>({})
const submitted = ref(false)
const started = ref(false)
const link = ref('')
const status = ref('')
const { available, submitEnquiry } = useWhatsApp()
const { track } = useAnalytics()
const root = ref<HTMLFormElement | null>(null)
const programmes = [...siteContent.programmes.map(item => item.name), siteContent.special.name]
const classLevels = ['Kindergarten', 'Primary 1–3', 'Primary 4–6', 'JSS 1–3', 'Other']

watch(selected, value => { if (value) form.programme = value }, { immediate: true })
watch(() => form.programme, value => { selected.value = value })

const errors = computed<Record<string, string>>(() => {
  const result: Record<string, string> = {}
  if (!form.parent.trim()) result.parent = 'Enter the parent or guardian name.'
  if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) result.email = 'Enter a valid email address.'
  const digits = form.phone.replace(/\D/g, '')
  if (!/^\+[1-9][\d\s()-]{7,20}$/.test(form.phone.trim()) || digits.length < 8 || digits.length > 15) {
    result.phone = 'Enter an international number starting with + and the country code.'
  }
  if (!form.child.trim()) result.child = 'Enter the child’s name.'
  if (!programmes.includes(form.programme)) result.programme = 'Choose a programme.'
  if (form.information.length > 500) result.information = 'Use 500 characters or fewer.'
  return result
})

function errorFor(field: string) {
  return (submitted.value || touched[field]) ? errors.value[field] : ''
}

function start() {
  if (!started.value) {
    started.value = true
    track('form_start')
  }
}

const website = ref('')
async function submit() {
  submitted.value = true
  status.value = ''
  link.value = ''
  if (website.value) return
  const first = Object.keys(errors.value)[0]
  if (first) {
    await nextTick()
    root.value?.querySelector<HTMLElement>('#field-' + first)?.focus()
    return
  }
  if (!available.value) {
    status.value = 'WhatsApp contact is being set up. Please check back soon.'
    return
  }
  const details = { ...form, parent: form.parent.trim(), email: form.email.trim(), child: form.child.trim(), phone: form.phone.trim() }
  link.value = submitEnquiry(details)
  status.value = 'We have opened WhatsApp with your details. Press send to finish.'
  track('form_submit_whatsapp')
}
</script>

<template>
  <form ref="root" class="form-card stack" novalidate @submit.prevent="submit" @focusin="start">
    <h3 class="form-title">Enrolment enquiry</h3>
    <div class="field-grid">
      <div class="field field-span-two">
        <label for="field-parent">Parent or guardian name *</label>
        <input id="field-parent" v-model="form.parent" autocomplete="name" required :aria-invalid="!!errorFor('parent')" :aria-describedby="errorFor('parent') ? 'error-parent' : undefined" @blur="touched.parent = true">
        <span v-if="errorFor('parent')" id="error-parent" class="field-error">{{ errorFor('parent') }}</span>
      </div>
      <div class="field">
        <label for="field-email">Email address</label>
        <input id="field-email" v-model="form.email" type="email" autocomplete="email" :aria-invalid="!!errorFor('email')" :aria-describedby="errorFor('email') ? 'error-email' : undefined" @blur="touched.email = true">
        <span v-if="errorFor('email')" id="error-email" class="field-error">{{ errorFor('email') }}</span>
      </div>
      <div class="field">
        <label for="field-phone">WhatsApp or phone number *</label>
        <input id="field-phone" v-model="form.phone" type="tel" autocomplete="tel" placeholder="+234 ..." required :aria-invalid="!!errorFor('phone')" :aria-describedby="errorFor('phone') ? 'error-phone' : undefined" @blur="touched.phone = true">
        <span v-if="errorFor('phone')" id="error-phone" class="field-error">{{ errorFor('phone') }}</span>
      </div>
      <div class="field field-span-two">
        <label for="field-child">Child’s name *</label>
        <input id="field-child" v-model="form.child" required :aria-invalid="!!errorFor('child')" :aria-describedby="errorFor('child') ? 'error-child' : undefined" @blur="touched.child = true">
        <span v-if="errorFor('child')" id="error-child" class="field-error">{{ errorFor('child') }}</span>
      </div>
      <div class="field">
        <label for="field-class">Child’s current class or level</label>
        <select id="field-class" v-model="form.className">
          <option value="">Select a level</option>
          <option v-for="level in classLevels" :key="level" :value="level">{{ level }}</option>
        </select>
      </div>
      <div class="field">
        <label for="field-programme">Programme of interest *</label>
        <select id="field-programme" v-model="form.programme" required :aria-invalid="!!errorFor('programme')" :aria-describedby="errorFor('programme') ? 'error-programme' : undefined" @blur="touched.programme = true">
          <option value="">Select a programme</option>
          <option v-for="programme in programmes" :key="programme" :value="programme">{{ programme }}</option>
        </select>
        <span v-if="errorFor('programme')" id="error-programme" class="field-error">{{ errorFor('programme') }}</span>
      </div>
      <div class="field full-field">
        <label for="field-information">Additional information (optional)</label>
        <textarea id="field-information" v-model="form.information" maxlength="500" rows="3" placeholder="Anything we should know about your child’s needs or goals?" />
        <span class="field-counter">{{ form.information.length }}/500</span>
      </div>
    </div>
    <div class="hidden" aria-hidden="true">
      <label for="website">Website</label>
      <input id="website" v-model="website" tabindex="-1" autocomplete="off">
    </div>
    <div aria-live="polite" aria-atomic="true">
      <p v-if="submitted && Object.keys(errors).length" class="field-error">Please correct the highlighted fields.</p>
      <p v-if="status" class="small-note">{{ status }}</p>
    </div>
    <button class="button enrol-submit w-full" type="submit">Enrol Your Child</button>
    <a v-if="link" :href="link" target="_blank" rel="noopener noreferrer" class="underline text-purple">Open WhatsApp with your details</a>
    <p class="form-privacy">By sending this form you agree to our <a href="/privacy">privacy policy</a>.</p>
  </form>
</template>
