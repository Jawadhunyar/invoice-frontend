import Head from 'next/head'
import InvoiceEditor from '../components/InvoiceEditor'
import Sidebar from '../components/Sidebar'

export default function Home() {
  return (
    <div>
      <Head>
        <title>Invoice SaaS - Dashboard</title>
        {/* AdSense: add your AdSense script here when ready */}
      </Head>

      <main style={{display:'flex',gap:24,padding:24}}>
        <div style={{flex:1}}>
          <InvoiceEditor />
        </div>
        <aside style={{width:360}}>
          <Sidebar />
        </aside>
      </main>
    </div>
  )
}
