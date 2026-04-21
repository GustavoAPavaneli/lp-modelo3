'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

// ---------------------------------------------------------------------------
// Scroll-reveal primitives
// ---------------------------------------------------------------------------

function useInView(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true) },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])

  return { ref, inView }
}

type Dir = 'up' | 'left' | 'right' | 'fade'

function Reveal({
  children,
  className = '',
  delay = 0,
  dir = 'up',
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  dir?: Dir
}) {
  const { ref, inView } = useInView()

  const hidden =
    dir === 'up'    ? 'opacity-0 translate-y-10'
    : dir === 'left'  ? 'opacity-0 -translate-x-10'
    : dir === 'right' ? 'opacity-0 translate-x-10'
    : 'opacity-0'

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${inView ? 'opacity-100 translate-y-0 translate-x-0' : hidden} ${className}`}
    >
      {children}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Icons
// ---------------------------------------------------------------------------

function TruckIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20 8h-3V4H3C1.9 4 1 4.9 1 6v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9 1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
    </svg>
  )
}

function TagIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21.41 11.58l-9-9A2 2 0 0 0 11 2H4a2 2 0 0 0-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58s1.05-.22 1.41-.58l7-7c.37-.37.59-.86.59-1.42 0-.55-.23-1.06-.59-1.42zM5.5 7C4.67 7 4 6.33 4 5.5S4.67 4 5.5 4 7 4.67 7 5.5 6.33 7 5.5 7z" />
    </svg>
  )
}

function ShieldIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
    </svg>
  )
}

function HeadsetIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 1C7.03 1 3 5.03 3 10v3a3 3 0 0 0-3 3v2a3 3 0 0 0 3 3h1v-8H3v-1c0-4.97 4.03-9 9-9s9 4.03 9 9v1h-1v8h1a3 3 0 0 0 3-3v-2a3 3 0 0 0-3-3v-3c0-4.97-4.03-9-9-9z" />
    </svg>
  )
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} de 5 estrelas`}>
      {[1, 2, 3, 4, 5].map(i => (
        <span key={i} className="text-lg" style={{ color: i <= rating ? '#c2884a' : '#ddd' }}>★</span>
      ))}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Label overlay — indica ao cliente o que cada bloco representa
// ---------------------------------------------------------------------------

function TemplateLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block bg-[#c2884a]/20 border border-[#c2884a]/50 text-[#c2884a] text-[9px] font-bold tracking-[0.2em] px-2 py-0.5 mb-2 select-none">
      ↳ {children}
    </span>
  )
}

function Hint({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  const { ref, inView } = useInView()
  return (
    <p
      ref={ref}
      className={`transition-all duration-700 ease-out flex items-center justify-center text-sm font-medium tracking-wide px-4 py-3 mb-8 w-full border ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      } ${
        dark
          ? 'bg-white/5 border-white/15 text-white/45'
          : 'bg-stone-100 border-stone-300 text-stone-500'
      }`}
    >
      {children}
    </p>
  )
}

// ---------------------------------------------------------------------------
// Header
// ---------------------------------------------------------------------------

function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-black/95 backdrop-blur-sm shadow-xl shadow-black/30' : 'bg-black'}`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#c2884a] flex items-center justify-center">
            <span className="text-black font-black text-lg leading-none">M</span>
          </div>
          <div>
            <span className="text-white text-sm font-black tracking-[0.15em]">SUA MARCA</span>
            <span className="block text-[#c2884a] text-[9px] tracking-[0.35em] font-semibold">LOGOTIPO AQUI</span>
          </div>
        </div>

        {/* Nav — itens substituídos pelo nome real das categorias */}
        <nav className="hidden md:flex items-center gap-8">
          {['Categoria 1', 'Categoria 2', 'Categoria 3', 'Promoções'].map(item => (
            <button
              key={item}
              className="text-white/80 text-[11px] font-bold tracking-[0.18em] hover:text-[#c2884a] transition-colors duration-200"
            >
              {item.toUpperCase()}
            </button>
          ))}
        </nav>

        {/* CTA principal do header */}
        <div className="hidden md:flex items-center gap-4">
          <button className="bg-[#c2884a] text-black text-[10px] font-black tracking-[0.2em] px-5 py-2.5 hover:bg-[#d49a5a] transition-colors duration-200">
            QUERO SABER MAIS
          </button>
        </div>

        {/* Mobile hamburger */}
        <button className="md:hidden flex flex-col gap-1.5 p-2" aria-label="Menu">
          <span className="block w-5 h-0.5 bg-white" />
          <span className="block w-5 h-0.5 bg-white" />
          <span className="block w-5 h-0.5 bg-white" />
        </button>
      </div>

      {/* Barra de aviso / promoção — mensagem rápida no topo */}
      <div className="bg-[#c2884a] text-black text-[10px] font-bold tracking-[0.25em] text-center py-2">
        TEXTO DE DESTAQUE · PROMOÇÃO, AVISO OU DIFERENCIAL IMPORTANTE DA EMPRESA
      </div>
    </header>
  )
}

// ---------------------------------------------------------------------------
// Hero
// ---------------------------------------------------------------------------

function Hero() {
  return (
    <section className="relative bg-[#0f0f0f] min-h-[640px] flex items-center overflow-hidden">
      {/* Imagem de fundo da seção principal */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80&auto=format&fit=crop"
          alt="Imagem de fundo do hero"
          fill
          className="object-cover opacity-35"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center w-full">

        {/* Lado esquerdo — texto principal da campanha */}
        <div className="animate-hero">
          <TemplateLabel>TAG / CAMPANHA</TemplateLabel>
          <h1 className="text-[clamp(3rem,7vw,5.5rem)] font-black leading-[0.88] text-white mb-6 tracking-tight">
            TÍTULO<br />
            <span className="text-[#c2884a]">PRINCIPAL</span><br />
            DA MARCA
          </h1>
          <p className="text-white/60 text-sm mb-8 max-w-sm leading-relaxed">
            Subtítulo ou descrição da oferta principal — aqui fica a promessa central da campanha,
            com até <strong className="text-white">destaque em negrito</strong> para reforçar o benefício.
          </p>
          <div className="flex gap-4">
            <button className="bg-[#c2884a] text-black px-8 py-4 text-[11px] font-black tracking-[0.25em] hover:bg-[#d49a5a] transition-colors duration-300 active:scale-95">
              EXPLORAR AGORA
            </button>
            <button className="border border-white/40 text-white px-8 py-4 text-[11px] font-bold tracking-[0.25em] hover:border-white hover:bg-white/10 transition-all duration-300">
              VER MAIS
            </button>
          </div>
          <p className="text-white/30 text-[10px] mt-4 tracking-wide">
            Texto de rodapé · Condições da oferta · Validade da promoção
          </p>
        </div>

        {/* Lado direito — grid de imagens do produto ou serviço */}
        <div className="animate-hero-delayed hidden md:grid grid-cols-[3fr_2fr] grid-rows-2 gap-3 h-[420px]">
          <div className="row-span-2 relative overflow-hidden group">
            <Image
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=700&q=85&auto=format&fit=crop"
              alt="Imagem principal do produto ou serviço"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute bottom-3 left-3 bg-black/60 text-white text-[9px] font-bold tracking-widest px-2 py-1">
              IMAGEM PRINCIPAL
            </div>
          </div>
          <div className="relative overflow-hidden group">
            <Image
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80&auto=format&fit=crop"
              alt="Imagem secundária"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute bottom-2 left-2 bg-black/60 text-white text-[9px] font-bold tracking-widest px-2 py-1">
              IMAGEM 2
            </div>
          </div>
          <div className="relative overflow-hidden group">
            <Image
              src="https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&q=80&auto=format&fit=crop"
              alt="Imagem terciária"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute bottom-2 left-2 bg-black/60 text-white text-[9px] font-bold tracking-widest px-2 py-1">
              IMAGEM 3
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ---------------------------------------------------------------------------
// Stats Strip — números de credibilidade
// ---------------------------------------------------------------------------

function Stats() {
  const stats = [
    { value: '48K+', label: 'Clientes Atendidos' },
    { value: '1.300+', label: 'Produtos / Serviços' },
    { value: '4.9★', label: 'Avaliação Média' },
    { value: '12+',  label: 'Anos de Mercado' },
  ]

  return (
    <section className="bg-white border-y border-stone-100">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <Hint>Coloque aqui os números reais da sua empresa — quanto maior, melhor!</Hint>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map(({ value, label }, i) => (
            <Reveal key={label} delay={i * 80} dir="up">
              <div className="text-center">
                <p className="text-3xl font-black text-black tracking-tight mb-1">{value}</p>
                <p className="text-stone-500 text-xs tracking-[0.15em] font-medium">{label.toUpperCase()}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ---------------------------------------------------------------------------
// Categories Grid — seções / segmentos da empresa
// ---------------------------------------------------------------------------

const CATEGORIES = [
  {
    name: 'Categoria 1',
    sub: 'Descrição curta da categoria',
    img: 'https://images.unsplash.com/photo-1520975954732-35dd22299614?w=700&q=80&auto=format&fit=crop&crop=top',
  },
  {
    name: 'Categoria 2',
    sub: 'Descrição curta da categoria',
    img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=700&q=80&auto=format&fit=crop',
  },
  {
    name: 'Categoria 3',
    sub: 'Descrição curta da categoria',
    img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700&q=80&auto=format&fit=crop',
  },
  {
    name: 'Categoria 4',
    sub: 'Descrição curta da categoria',
    img: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=700&q=80&auto=format&fit=crop',
  },
]

function Categories() {
  return (
    <section className="bg-[#f8f4f0] py-16">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="text-center mb-3">
            <p className="text-[#c2884a] text-[10px] font-bold tracking-[0.4em] mb-2">EXPLORE</p>
            <h2 className="text-3xl font-black text-black tracking-tight">NOSSAS CATEGORIAS</h2>
          </div>
          <Hint>Cada card representa uma categoria, linha de produto ou serviço da sua empresa</Hint>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {CATEGORIES.map(({ name, sub, img }, i) => (
            <Reveal key={name} delay={i * 100} dir="up">
              <button className="group relative w-full overflow-hidden aspect-[3/4] block focus:outline-none">
                <Image
                  src={img}
                  alt={name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-left">
                  <p className="text-white font-black text-lg leading-tight">{name}</p>
                  <p className="text-white/60 text-xs mt-0.5">{sub}</p>
                  <span className="inline-block mt-2 text-[#c2884a] text-[10px] font-bold tracking-[0.2em] group-hover:underline">
                    VER TUDO →
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ---------------------------------------------------------------------------
// Benefits — diferenciais da empresa
// ---------------------------------------------------------------------------

const BENEFITS = [
  {
    Icon: TruckIcon,
    title: 'Diferencial 1',
    desc: 'Descreva aqui o primeiro grande diferencial da sua empresa — algo que facilita a vida do cliente e te destaca da concorrência.',
    delay: 0,
  },
  {
    Icon: TagIcon,
    title: 'Diferencial 2',
    desc: 'Destaque a segunda vantagem que fará o cliente escolher você. Pode ser preço, variedade, qualidade ou exclusividade.',
    delay: 120,
  },
  {
    Icon: ShieldIcon,
    title: 'Diferencial 3',
    desc: 'Um diferencial que aumenta a confiança e reduz o atrito na decisão de compra. Garantias, segurança ou certificações.',
    delay: 240,
  },
  {
    Icon: HeadsetIcon,
    title: 'Diferencial 4',
    desc: 'Fale sobre o atendimento, suporte ou pós-venda. Mostre ao cliente que ele terá apoio em toda a jornada.',
    delay: 360,
  },
]

function Benefits() {
  return (
    <section className="bg-black py-14">
      <div className="max-w-7xl mx-auto px-6">
        <Hint dark>Até 4 diferenciais ou razões para o cliente escolher sua empresa em vez da concorrência</Hint>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {BENEFITS.map(({ Icon, title, desc, delay }) => (
            <Reveal key={title} delay={delay} dir="up">
              <div className="flex flex-col items-start gap-4">
                <div className="w-12 h-12 bg-[#c2884a]/15 border border-[#c2884a]/30 flex items-center justify-center text-[#c2884a]">
                  <Icon />
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm tracking-wide mb-2">{title}</h3>
                  <p className="text-white/50 text-xs leading-relaxed">{desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ---------------------------------------------------------------------------
// Featured Products / Serviços em destaque
// ---------------------------------------------------------------------------

const PRODUCTS = [
  {
    name: 'Nome do Produto ou Serviço 1',
    category: 'Categoria',
    badge: 'DESTAQUE',
    rating: 5,
    img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=85&auto=format&fit=crop',
  },
  {
    name: 'Nome do Produto ou Serviço 2',
    category: 'Categoria',
    badge: 'NOVO',
    rating: 5,
    img: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600&q=85&auto=format&fit=crop',
  },
  {
    name: 'Nome do Produto ou Serviço 3',
    category: 'Categoria',
    badge: 'POPULAR',
    rating: 4,
    img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=85&auto=format&fit=crop',
  },
  {
    name: 'Nome do Produto ou Serviço 4',
    category: 'Categoria',
    badge: null,
    rating: 4,
    img: 'https://images.unsplash.com/photo-1520975954732-35dd22299614?w=600&q=85&auto=format&fit=crop&crop=top',
  },
]

function FeaturedProducts() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="flex items-end justify-between mb-3">
            <div>
              <p className="text-[#c2884a] text-[10px] font-bold tracking-[0.4em] mb-2">EM DESTAQUE</p>
              <h2 className="text-3xl font-black text-black tracking-tight">MAIS VENDIDOS</h2>
            </div>
            <button className="hidden md:block text-[11px] font-bold tracking-[0.2em] text-stone-400 hover:text-black transition-colors border-b border-stone-300 hover:border-black pb-0.5">
              VER TODOS →
            </button>
          </div>
          <Hint>Grid de produtos ou serviços em destaque — troque as imagens, nomes e categorias pelos seus</Hint>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {PRODUCTS.map(({ name, category, badge, rating, img }, i) => (
            <Reveal key={name} delay={i * 100} dir="up">
              <div className="group cursor-pointer">
                <div className="relative overflow-hidden aspect-[4/5] mb-3 bg-stone-100">
                  <Image
                    src={img}
                    alt={name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  {badge && (
                    <span className="absolute top-3 left-3 bg-[#c2884a] text-black text-[9px] font-black tracking-[0.1em] px-2 py-1">
                      {badge}
                    </span>
                  )}
                  <div className="absolute bottom-3 left-3 right-3 bg-black text-white text-[10px] font-bold tracking-[0.2em] py-2.5 text-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    VER DETALHES
                  </div>
                </div>
                <p className="text-stone-400 text-[10px] font-semibold tracking-[0.2em] mb-1">{category.toUpperCase()}</p>
                <h3 className="text-black text-sm font-bold leading-tight mb-2">{name}</h3>
                <Stars rating={rating} />
                <p className="text-stone-400 text-[10px] mt-2 tracking-wide">Avaliação dos clientes</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ---------------------------------------------------------------------------
// Banner Promo — banner de destaque secundário
// ---------------------------------------------------------------------------

function PromoBanner() {
  return (
    <section className="relative overflow-hidden min-h-[340px] flex items-center">
      <Image
        src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1600&q=80&auto=format&fit=crop"
        alt="Banner de campanha"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative max-w-7xl mx-auto px-6 w-full">
        <Reveal dir="left">
          <TemplateLabel>BANNER SECUNDÁRIO DE CAMPANHA</TemplateLabel>
          <h2 className="text-white text-[clamp(2.5rem,6vw,4.5rem)] font-black leading-tight tracking-tight mb-4">
            TÍTULO DA<br />PROMOÇÃO AQUI
          </h2>
          <p className="text-white/60 text-sm mb-8 max-w-md">
            Descrição da promoção, lançamento ou evento especial. Use este espaço para reforçar
            uma segunda oferta ou chamada de ação importante.
          </p>
          <button className="bg-white text-black px-10 py-4 text-[11px] font-black tracking-[0.25em] hover:bg-[#c2884a] transition-colors duration-300">
            QUERO APROVEITAR
          </button>
        </Reveal>
      </div>
    </section>
  )
}

// ---------------------------------------------------------------------------
// Testimonials — depoimentos de clientes
// ---------------------------------------------------------------------------

const TESTIMONIALS = [
  {
    name: 'Nome do Cliente',
    location: 'Cidade, Estado',
    rating: 5,
    text: '"Aqui vai o depoimento real de um cliente satisfeito. Relatos autênticos transmitem confiança e ajudam novos clientes a tomar a decisão de compra com mais segurança."',
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80&auto=format&fit=crop',
    product: 'Produto ou Serviço Adquirido',
    delay: 0,
  },
  {
    name: 'Nome do Cliente',
    location: 'Cidade, Estado',
    rating: 5,
    text: '"Este espaço é reservado para um segundo depoimento. Uma avaliação curta e honesta é mais poderosa do que qualquer texto publicitário criado pela empresa."',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80&auto=format&fit=crop',
    product: 'Produto ou Serviço Adquirido',
    delay: 150,
  },
  {
    name: 'Nome do Cliente',
    location: 'Cidade, Estado',
    rating: 5,
    text: '"Terceiro depoimento. Idealmente use clientes reais com fotos verdadeiras. Você pode incluir prints de redes sociais ou WhatsApp como prova social adicional."',
    img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80&auto=format&fit=crop',
    product: 'Produto ou Serviço Adquirido',
    delay: 300,
  },
]

function Testimonials() {
  return (
    <section className="bg-[#f8f4f0] py-16">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="text-center mb-3">
            <p className="text-[#c2884a] text-[10px] font-bold tracking-[0.4em] mb-2">DEPOIMENTOS</p>
            <h2 className="text-3xl font-black text-black tracking-tight">O QUE NOSSOS CLIENTES DIZEM</h2>
          </div>
          <p className="text-center text-stone-400 text-xs tracking-wide mb-10">
            ↳ Seção de prova social — depoimentos reais aumentam a taxa de conversão
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map(({ name, location, rating, text, img, product, delay }, i) => (
            <Reveal key={i} delay={delay} dir="up">
              <div className="bg-white p-6 flex flex-col gap-4 shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="flex items-center gap-3">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0">
                    <Image src={img} alt={name} fill className="object-cover" />
                  </div>
                  <div>
                    <p className="font-bold text-sm text-black">{name}</p>
                    <p className="text-stone-400 text-xs">{location}</p>
                  </div>
                  <div className="ml-auto">
                    <Stars rating={rating} />
                  </div>
                </div>
                <p className="text-stone-600 text-sm leading-relaxed flex-1">{text}</p>
                <p className="text-[#c2884a] text-[10px] font-bold tracking-[0.15em] border-t border-stone-100 pt-3">
                  ✓ COMPRA VERIFICADA · {product.toUpperCase()}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ---------------------------------------------------------------------------
// Media / Featured On — onde a marca foi citada
// ---------------------------------------------------------------------------

function FeaturedOn() {
  const partners = ['PARCEIRO 1', 'PARCEIRO 2', 'PARCEIRO 3', 'PARCEIRO 4']

  return (
    <section className="bg-white py-12 border-y border-stone-100">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="flex items-center gap-5 mb-3">
            <div className="flex-1 h-px bg-stone-200" />
            <h2 className="text-stone-400 font-bold tracking-[0.3em] text-[11px] whitespace-nowrap">
              DESTAQUE NA MÍDIA / PARCEIROS
            </h2>
            <div className="flex-1 h-px bg-stone-200" />
          </div>
          <Hint>Logos de veículos de imprensa, parceiros ou certificações que validam sua marca</Hint>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {partners.map((name, i) => (
            <Reveal key={name} delay={i * 80} dir="fade">
              <div className="flex items-center justify-center h-16 border border-stone-200 text-stone-400 font-black text-base tracking-widest hover:border-[#c2884a] hover:text-stone-700 transition-all duration-300 cursor-pointer">
                {name}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ---------------------------------------------------------------------------
// Newsletter — captura de leads
// ---------------------------------------------------------------------------

function Newsletter() {
  return (
    <section className="bg-black py-16">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <Reveal>
          <TemplateLabel>CAPTURA DE LEADS / NEWSLETTER</TemplateLabel>
          <h2 className="text-white text-3xl font-black tracking-tight mb-3 mt-2">
            FIQUE POR DENTRO DAS NOVIDADES
          </h2>
          <p className="text-white/50 text-sm mb-8">
            Cadastre-se e receba conteúdos exclusivos, lançamentos e ofertas especiais
            diretamente no seu e-mail. Cancele quando quiser.
          </p>
          <form className="flex gap-2 max-w-md mx-auto" onSubmit={e => e.preventDefault()}>
            <input
              type="email"
              placeholder="seu@email.com"
              className="flex-1 bg-white/10 border border-white/20 text-white placeholder:text-white/30 text-sm px-4 py-3 focus:outline-none focus:border-[#c2884a] transition-colors"
            />
            <button
              type="submit"
              className="bg-[#c2884a] text-black px-6 py-3 text-[10px] font-black tracking-[0.2em] hover:bg-[#d49a5a] transition-colors shrink-0"
            >
              ASSINAR
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

// ---------------------------------------------------------------------------
// Footer
// ---------------------------------------------------------------------------

function Footer() {
  const linkCols = [
    { title: 'Empresa',  links: ['Sobre Nós', 'Trabalhe Conosco', 'Imprensa', 'Responsabilidade'] },
    { title: 'Ajuda',    links: ['Atendimento', 'Fale Conosco', 'Rastreio', 'Trocas e Devoluções'] },
    { title: 'Explore',  links: ['Novidades', 'Mais Vendidos', 'Promoções', 'Programa de Fidelidade'] },
  ]

  const locations = [
    { city: 'CIDADE 1',  addr: 'Endereço Completo, Nº', region: 'Cidade — UF', tel: '(00) 0000-0000' },
    { city: 'CIDADE 2',  addr: 'Endereço Completo, Nº', region: 'Cidade — UF', tel: '(00) 0000-0000' },
    { city: 'CIDADE 3',  addr: 'Endereço Completo, Nº', region: 'Cidade — UF', tel: '(00) 0000-0000' },
  ]

  return (
    <footer className="bg-[#0a0a0a] text-white">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">

        <div className="grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-12 mb-14 pb-12 border-b border-white/10">

          {/* Coluna da marca */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-[#c2884a] flex items-center justify-center">
                <span className="text-black font-black text-lg">M</span>
              </div>
              <div>
                <span className="text-white text-sm font-black tracking-[0.15em]">SUA MARCA</span>
                <span className="block text-[#c2884a] text-[9px] tracking-[0.35em] font-semibold">SLOGAN AQUI</span>
              </div>
            </div>
            <p className="text-white/40 text-xs leading-relaxed max-w-xs mb-6">
              Breve descrição da empresa — missão, posicionamento ou proposta de valor em duas
              linhas. Reforce o que torna sua marca única.
            </p>
            <div className="flex items-center gap-3">
              {['𝕏', '◎', 'f', 'in'].map((icon, i) => (
                <button key={i} className="w-8 h-8 border border-white/20 flex items-center justify-center text-white/50 hover:border-[#c2884a] hover:text-[#c2884a] transition-all text-sm">
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Links + Localizações */}
          <div className="grid grid-cols-2 md:grid-cols-[3fr_2fr] gap-10">
            <div className="grid grid-cols-3 gap-4">
              {linkCols.map(({ title, links }) => (
                <div key={title}>
                  <p className="text-[10px] font-bold tracking-[0.25em] text-white/40 mb-4">{title.toUpperCase()}</p>
                  <ul className="space-y-2.5">
                    {links.map(link => (
                      <li key={link}>
                        <a href="#" className="text-white/40 text-xs hover:text-white transition-colors">{link}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div>
              <p className="text-[10px] font-bold tracking-[0.25em] text-white/40 mb-4">LOJAS / FILIAIS</p>
              <div className="space-y-5">
                {locations.map(loc => (
                  <div key={loc.city}>
                    <p className="text-[10px] font-black tracking-widest text-[#c2884a] mb-1">{loc.city}</p>
                    <p className="text-white/40 text-[11px] leading-relaxed">{loc.addr}</p>
                    <p className="text-white/40 text-[11px]">{loc.region}</p>
                    <p className="text-white/30 text-[11px]">{loc.tel}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Barra inferior */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-white/25 text-[11px]">
            © 2025 Sua Empresa · CNPJ 00.000.000/0001-00 · Todos os direitos reservados
          </p>
          <div className="flex gap-5">
            {['Mapa do Site', 'Termos de Uso', 'Privacidade', 'Cookies'].map(link => (
              <a key={link} href="#" className="text-white/25 text-[11px] hover:text-white/70 transition-colors">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Header />
      <Hero />
      <Stats />
      <Categories />
      <Benefits />
      <FeaturedProducts />
      <PromoBanner />
      <Testimonials />
      <FeaturedOn />
      <Newsletter />
      <Footer />
    </main>
  )
}
