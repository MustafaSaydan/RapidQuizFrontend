import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import QuestionDiagram from './QuestionDiagram.vue'

const SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10">' +
  '<rect width="10" height="10" fill="#0E2A1B"/></svg>'

function render(svg: string) {
  return mount(QuestionDiagram, { props: { svg, label: 'Soru şeması' } })
}

describe('QuestionDiagram', () => {
  it('şemayı img içinde data URI olarak basar, v-html ile değil', () => {
    const wrapper = render(SVG)
    const img = wrapper.get('img')

    expect(img.attributes('src')).toMatch(/^data:image\/svg\+xml,/)
    // Ham SVG hiçbir yerde DOM'a enjekte edilmemeli.
    expect(wrapper.html()).not.toContain('<rect')
    expect(wrapper.find('svg').exists()).toBe(false)
  })

  it('renk kodundaki # karakterini kaçırır', () => {
    // Kaçırılmazsa tarayıcı '#0E2A1B...' kısmını fragment sayar ve görsel
    // sessizce boş çıkar — ekranda hiçbir hata görünmeden şema kaybolur.
    const source = render(SVG).get('img').attributes('src') ?? ''

    expect(source).not.toContain('#')
    expect(source).toContain('%230E2A1B')
  })

  it('betik içeren bir şema img içinde çalışamaz', () => {
    // Sunucu doğrulaması bunu zaten reddeder; bu test ikinci katmanı sınar:
    // içerik ne olursa olsun <img> sınırını aşıp DOM'a script giremez.
    const wrapper = render(SVG.replace('</svg>', '<script>alert(1)<\/script></svg>'))

    expect(wrapper.html()).not.toContain('<script')
    expect(wrapper.get('img').attributes('src')).toContain('%3Cscript%3E')
  })

  it('alternatif metni ekran okuyucuya verir', () => {
    expect(render(SVG).get('img').attributes('alt')).toBe('Soru şeması')
  })
})
