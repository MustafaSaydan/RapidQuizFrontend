import { mount, RouterLinkStub } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import AboutView from './AboutView.vue'
import PrivacyView from './PrivacyView.vue'

const options = { global: { stubs: { RouterLink: RouterLinkStub } } }

describe('yasal sayfalar', () => {
  it('Hakkında sayfası resmî olmadığını söyler', () => {
    expect(mount(AboutView, options).text()).toContain('resmî sitesi değildir')
  })

  it('gizlilik metni saklanan temel verileri anlatır', () => {
    const text = mount(PrivacyView, options).text()
    for (const word of ['Takma ad', 'IP adresi', '30 günden', 'Frankfurt', '__cf_bm']) {
      expect(text).toContain(word)
    }
  })
})
