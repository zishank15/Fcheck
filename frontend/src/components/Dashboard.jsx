// src/components/Dashboard.jsx
import React, { useContext, useState, useEffect } from 'react';
import { ThemeContext } from '../context/ThemeContext.jsx';
import InvoiceVerifier   from './InvoiceVerifier.jsx';
import PhishingScanner   from './PhishingScanner.jsx';
import VendorTrustScore  from './VendorTrustScore.jsx';
import AccessLogger      from './AccessLogger.jsx';
import AdFraudMonitor    from './AdFraudMonitor.jsx';
import ChargebackShield  from './ChargebackShield.jsx';
import BrandMonitor      from './BrandMonitor.jsx';

import { ShieldCheck } from 'lucide-react';
import { motion }      from 'framer-motion';
import CountUp         from 'react-countup';
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Label,
  LineChart, Line, XAxis, YAxis, CartesianGrid
} from 'recharts';

export default function Dashboard() {
  const { dark, toggle } = useContext(ThemeContext);
  const [tab, setTab]    = useState('invoice');
  const [stats, setStats] = useState({ invoices:65, phishing:20, vendors:15 });
  const [pieData, setPieData] = useState([
    { name:'Invoices OK', value:65 },
    { name:'Phishing',    value:20 },
    { name:'Vendors Bad', value:15 },
  ]);
  const [now, setNow] = useState(new Date());
  const [activeSlice, setActiveSlice] = useState(null);

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const refreshStats = () => {
    const inv = 60 + Math.floor(Math.random()*21);
    const phy = 10 + Math.floor(Math.random()*11);
    const ven =  5 + Math.floor(Math.random()*11);
    setStats({ invoices:inv, phishing:phy, vendors:ven });
    setPieData([{name:'Invoices OK',value:inv},{name:'Phishing',value:phy},{name:'Vendors Bad',value:ven}]);
  };

  const COLORS = ['#22c55e','#facc15','#f43f5e'];
  const lineData = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((d,i)=>({
    date:d,
    value: stats.invoices + Math.round(5 * Math.sin(i/2))
  }));

  const tabs = [
    ['invoice','Invoice Verifier'],
    ['scanner','Phishing Scanner'],
    ['trust','Vendor Trust Score'],
    ['access','Access Logger'],
    ['adfraud','Ad Fraud Monitor'],
    ['charge','Chargeback Shield'],
    ['brand','Brand Monitor'],
  ];

  return (
    <div className={`flex min-h-screen bg-gray-100 ${dark?'dark:bg-gray-900':''}`}>
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-gray-800 p-6 hidden lg:block">
        <div className="flex items-center mb-6">
          <ShieldCheck className="h-8 w-8 text-blue-500 dark:text-blue-400"/>
          <div className="ml-3">
            <h2 className="text-2xl font-bold">FraudShield</h2>
            <span className="text-xs text-gray-500 dark:text-gray-400">by ASAP</span>
          </div>
        </div>
        {tabs.map(([id,label])=>(
          <button key={id}
            onClick={()=>setTab(id)}
            className={`w-full text-left px-4 py-2 mb-2 rounded-lg transition-colors ${
              tab===id
                ? 'bg-blue-600 text-white'
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >{label}</button>
        ))}
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col">
        <header className="flex justify-between items-center bg-white dark:bg-gray-800 px-6 py-4 shadow">
          <div className="flex items-center space-x-4 lg:hidden">
            <ShieldCheck className="h-6 w-6 text-blue-500 dark:text-blue-400"/>
            <h1 className="text-xl font-semibold">FraudShield</h1>
          </div>
          <div className="flex items-center space-x-4">
            <button onClick={toggle} className="px-3 py-2 bg-gray-200 dark:bg-gray-700 rounded">
              {dark?'☀️ Light':'🌙 Dark'}
            </button>
            <button onClick={refreshStats} className="px-3 py-2 bg-blue-600 text-white rounded">
              Refresh
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-auto px-4 sm:px-6 md:px-8">
          {/* Overview */}
          <section className="my-8">
            <h3 className="text-2xl mb-4 font-semibold text-blue-400 dark:text-blue-300">Overview</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {[
                ['✅','Validated Invoices', stats.invoices,'text-green-500'],
                ['⚠️','Phishing Flagged',    stats.phishing,'text-yellow-400'],
                ['❌','Suspicious Vendors', stats.vendors, 'text-red-500']
              ].map(([icon,label,value,color],i)=>(
                <motion.div key={i} whileHover={{scale:1.03}}
                  className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex items-center space-x-4"
                >
                  <div className={`text-4xl ${color}`}>{icon}</div>
                  <div>
                    <p className="text-gray-600 dark:text-gray-400">{label}</p>
                    <CountUp end={value} duration={1.5}
                      className="text-3xl font-bold text-blue-500 dark:text-blue-300"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Tools */}
          <section className="my-8">
            <h3 className="text-2xl mb-4 font-semibold text-yellow-400 dark:text-yellow-300">Tools</h3>
            <div className="space-y-6">
              {tab==='invoice' && <InvoiceVerifier />}
              {tab==='scanner' && <PhishingScanner />}
              {tab==='trust'   && <VendorTrustScore />}
              {tab==='access'  && <AccessLogger />}
              {tab==='adfraud' && <AdFraudMonitor />}
              {tab==='charge'  && <ChargebackShield />}
              {tab==='brand'   && <BrandMonitor />}
            </div>
          </section>

          {/* Analytics */}
          <section className="my-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-semibold text-green-400 dark:text-green-300">Analytics</h3>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {now.toLocaleTimeString()}
              </span>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Pie */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex flex-col items-center">
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={pieData} dataKey="value" nameKey="name"
                      innerRadius={60} outerRadius={100}
                      startAngle={90} endAngle={-270} paddingAngle={4}
                      activeIndex={activeSlice}
                      onMouseEnter={(_,i)=>setActiveSlice(i)}
                      onMouseLeave={()=>setActiveSlice(null)}
                      isAnimationActive animationDuration={800}
                    >
                      {pieData.map((entry,i)=>(
                        <Cell key={i} fill={COLORS[i]}
                          stroke={i===activeSlice?'#3b82f6':'transparent'}
                          strokeWidth={i===activeSlice?4:0}
                        />
                      ))}
                      <Label position="center"
                        content={({viewBox:{cx,cy}})=>
                          <text x={cx} y={cy} dy={8} textAnchor="middle"
                            className="text-2xl font-bold text-blue-500 dark:text-blue-300"
                          >
                            {pieData[0].value}%
                          </text>
                        }
                      />
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: dark?'#2d3748':'#fff', borderRadius:'6px'
                      }}
                      itemStyle={{color:dark?'#fff':'#000'}}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <p className="mt-4 text-gray-500 dark:text-gray-400 text-center">
                  {activeSlice!==null
                    ? `${pieData[activeSlice].name}: ${pieData[activeSlice].value}`
                    : 'Hover a segment'}
                </p>
              </div>
              {/* Line */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                <h4 className="text-lg font-medium mb-4 text-center text-gray-700 dark:text-gray-300">
                  Invoice Trend (Last 7 days)
                </h4>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={lineData} margin={{top:0,right:0,left:0,bottom:0}}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip wrapperStyle={{borderRadius:'6px'}}/>
                    <Line type="monotone" dataKey="value"
                      stroke="#3b82f6" strokeWidth={2}
                      dot={{r:3}} activeDot={{r:6}}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

