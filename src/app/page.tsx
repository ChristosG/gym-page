import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Programs from '@/components/Programs'
import Timetable from '@/components/Timetable'
import About from '@/components/About'
import Contact from '@/components/Contact'
//sometest
export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-x-hidden">
      <Header />
      <Hero />
      <Programs />
      <Timetable />
      <About />
      <Contact />
    </main>
  )
}
