import React, { useState, useEffect } from 'react';
import { io, Socket } from 'socket.io-client';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { FileText, RefreshCw, AlertCircle } from 'lucide-react';
import './App.css';

// Senior pattern: centralize chart registration at module level
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface Document {
  id: number;
  type: string;
  status: string;
  gibStatus: string;
  date: string;
  size: string;
}

const App: React.FC = () => {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [filter, setFilter] = useState('');
  const [sortBy, setSortBy] = useState<'date' | 'status'>('date');
  const [, setSocket] = useState<Socket | null>(null);
  const [selectedPdf, setSelectedPdf] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Production'da axios instance + interceptors kullanılmalı
  const fetchDocuments = async () => {
    setLoading(true);
    setError(null);
    try {
      // Gerçekte axios.get('/api/documents')
      const mock: Document[] = [
        { id: 1, type: 'Fatura', status: 'Onaylandı', gibStatus: 'Başarılı', date: '2026-05-18', size: '245 KB' },
        { id: 2, type: 'İrsaliye', status: 'Bekliyor', gibStatus: 'İşleniyor', date: '2026-05-19', size: '132 KB' },
      ];
      setDocuments(mock);
    } catch (e) {
      setError('Veri alınamadı');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDocuments();
    // WebSocket bağlantısı - reconnect logic production'da eklenecek
    const s = io('ws://localhost:3001'); // Production'da gerçek endpoint
    setSocket(s);

    s.on('documentUpdate', (data: Document) => {
      setDocuments(prev => [...prev.filter(d => d.id !== data.id), data]);
    });

    return () => { s.disconnect(); };
  }, []);

  const filteredDocs = documents
    .filter(d => d.type.toLowerCase().includes(filter.toLowerCase()) || d.status.toLowerCase().includes(filter.toLowerCase()))
    .sort((a, b) => sortBy === 'date' ? b.date.localeCompare(a.date) : a.status.localeCompare(b.status));

  const chartData = {
    labels: documents.map(d => d.date),
    datasets: [{ label: 'Belge Sayısı', data: documents.map((_, i) => i + 1), backgroundColor: '#3b82f6' }]
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-semibold">E-Belge Dashboard</h1>
        <button onClick={fetchDocuments} className="flex items-center gap-2 px-4 py-2 bg-blue-600 rounded hover:bg-blue-700">
          <RefreshCw size={16} /> Yenile
        </button>
      </header>

      {loading && <div className="text-center py-8">Yükleniyor...</div>}
      {error && <div className="text-red-400 text-center py-4">{error}</div>}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Status Indicators */}
        <div className="bg-gray-900 p-6 rounded-xl">
          <h2 className="text-xl mb-4 flex items-center gap-2"><AlertCircle /> GİB Entegrasyon Durumu</h2>
          <div className="space-y-3">
            <div className="flex justify-between"><span>API Bağlantısı</span><span className="text-green-400">Aktif</span></div>
            <div className="flex justify-between"><span>Son Senkronizasyon</span><span>2 dk önce</span></div>
          </div>
        </div>

        {/* Charts */}
        <div className="lg:col-span-2 bg-gray-900 p-6 rounded-xl">
          <h2 className="text-xl mb-4">Belge Trendleri</h2>
          <Bar data={chartData} />
        </div>

        {/* Data Table */}
        <div className="lg:col-span-3 bg-gray-900 p-6 rounded-xl overflow-x-auto">
          <div className="flex gap-4 mb-4">
            <input type="text" placeholder="Filtrele..." value={filter} onChange={e => setFilter(e.target.value)} className="bg-gray-800 px-4 py-2 rounded flex-1" />
            <select onChange={e => setSortBy(e.target.value as any)} className="bg-gray-800 px-4 py-2 rounded">
              <option value="date">Tarihe Göre</option>
              <option value="status">Duruma Göre</option>
            </select>
          </div>
          <table className="w-full text-left">
            <thead><tr className="border-b border-gray-700"><th>ID</th><th>Tür</th><th>Durum</th><th>GİB</th><th>Tarih</th><th>Boyut</th><th>İşlem</th></tr></thead>
            <tbody>
              {filteredDocs.map(doc => (
                <tr key={doc.id} className="border-b border-gray-800 hover:bg-gray-800">
                  <td>{doc.id}</td><td>{doc.type}</td><td>{doc.status}</td><td>{doc.gibStatus}</td><td>{doc.date}</td><td>{doc.size}</td>
                  <td><button onClick={() => setSelectedPdf(`/samples/${doc.id}.pdf`)} className="text-blue-400"><FileText size={18}/></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* PDF Preview Modal */}
      {selectedPdf && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50" onClick={() => setSelectedPdf(null)}>
          <div className="bg-white p-4 rounded max-w-4xl w-full mx-4">
            <iframe src={selectedPdf} className="w-full h-[70vh]" title="PDF Önizleme" />
          </div>
        </div>
      )}
    </div>
  );
};

export default App;