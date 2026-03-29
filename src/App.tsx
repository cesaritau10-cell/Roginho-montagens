/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Copy, Upload } from 'lucide-react';

export default function App() {
  const [servico, setServico] = useState('Armário de Cozinha (R$ 50,00)');
  const [nome, setNome] = useState('');
  const [data, setData] = useState('');
  const [hora, setHora] = useState('');
  const [comprovante, setComprovante] = useState<File | null>(null);

  const copiarPix = () => {
    navigator.clipboard.writeText("53984777613");
    alert("Chave PIX copiada para a área de transferência!");
  };

  const enviarWhatsApp = () => {
    const numWhats = "5553984777613";

    if (!nome || !data || !hora) {
      alert("Por favor, preencha todos os campos para agendar.");
      return;
    }

    if (!comprovante) {
      alert("Por favor, anexe o comprovante de pagamento PIX para confirmar o agendamento.");
      return;
    }

    // Formatação da data para o padrão BR
    const dataBR = data.split('-').reverse().join('/');

    const mensagem = `Olá Roginho! Meu nome é ${nome}. Gostaria de agendar a montagem de: *${servico}* para o dia ${dataBR} às ${hora}.\n\n✅ *Pagamento PIX realizado!*\n(Lembre-se de enviar a imagem do comprovante aqui na conversa para eu validar)`;
    
    const url = `https://wa.me/${numWhats}?text=${encodeURIComponent(mensagem)}`;
    
    window.open(url, '_blank');
  };

  return (
    <div className="p-4 md:p-8 min-h-screen flex flex-col items-center justify-center">
      <div className="max-w-2xl w-full mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl neon-text mb-2">ROGINHO MONTADOR</h1>
          <p className="text-cyan-400 tracking-widest uppercase text-sm">Montagem de Móveis & Artefatos de Madeira</p>
        </header>

        <div className="glass-card neon-border p-6 md:p-8">
          <div className="space-y-6">
            
            <div>
              <label className="block text-cyan-400 mb-2 uppercase text-xs font-bold">Selecione o Serviço:</label>
              <select 
                value={servico}
                onChange={(e) => setServico(e.target.value)}
                className="w-full p-4 rounded-lg cursor-pointer"
              >
                <option value="Armário de Cozinha (R$ 50,00)">Armário de Cozinha - Média R$ 50,00</option>
                <option value="Guarda-Roupa">Guarda-Roupa / Dormitório</option>
                <option value="Painel de TV">Painel de TV / Home</option>
                <option value="Móveis de Escritório">Móveis de Escritório</option>
                <option value="Reparos Gerais">Reparos e Artefatos de Madeira</option>
              </select>
            </div>

            <div>
              <label className="block text-cyan-400 mb-2 uppercase text-xs font-bold">Seu Nome:</label>
              <input 
                type="text" 
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Digite seu nome" 
                className="w-full p-4 rounded-lg" 
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-cyan-400 mb-2 uppercase text-xs font-bold">Data:</label>
                <input 
                  type="date" 
                  value={data}
                  onChange={(e) => setData(e.target.value)}
                  className="w-full p-4 rounded-lg" 
                />
              </div>
              <div>
                <label className="block text-cyan-400 mb-2 uppercase text-xs font-bold">Horário:</label>
                <input 
                  type="time" 
                  value={hora}
                  onChange={(e) => setHora(e.target.value)}
                  className="w-full p-4 rounded-lg" 
                />
              </div>
            </div>

            {/* PIX Section */}
            <div className="mt-8 p-5 border border-cyan-400/50 rounded-lg bg-cyan-950/20 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-600 to-cyan-400"></div>
              <h3 className="text-cyan-400 font-bold uppercase text-sm mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                Confirmação via PIX
              </h3>
              <p className="text-sm text-gray-300 mb-4">Para confirmar seu agendamento, efetue o pagamento e anexe o comprovante.</p>
              
              <div className="bg-black/60 p-4 rounded-lg text-center mb-5 border border-gray-800 flex flex-col items-center justify-center">
                <p className="text-xs text-gray-400 uppercase mb-2">Chave PIX (Celular)</p>
                <div className="flex items-center gap-3">
                  <p className="text-2xl font-mono text-white tracking-widest">53984777613</p>
                  <button onClick={copiarPix} className="p-2 bg-gray-800 hover:bg-gray-700 rounded-md transition-colors" title="Copiar chave PIX">
                    <Copy size={18} className="text-cyan-400" />
                  </button>
                </div>
              </div>
              
              <div>
                <label className="block text-cyan-400 mb-2 uppercase text-xs font-bold">Comprovante de Pagamento:</label>
                <div className="relative">
                  <input 
                    type="file" 
                    id="comprovante"
                    accept="image/*,.pdf"
                    onChange={(e) => setComprovante(e.target.files?.[0] || null)}
                    className="hidden" 
                  />
                  <label 
                    htmlFor="comprovante"
                    className="flex items-center justify-center gap-2 w-full p-4 rounded-lg border-2 border-dashed border-cyan-800 hover:border-cyan-400 bg-black/30 text-gray-300 hover:text-cyan-400 transition-colors cursor-pointer"
                  >
                    <Upload size={20} />
                    <span className="text-sm font-medium truncate max-w-[200px] md:max-w-xs">
                      {comprovante ? comprovante.name : "Clique para anexar o comprovante"}
                    </span>
                  </label>
                </div>
                {comprovante && <p className="text-xs text-green-400 mt-2 text-center">Comprovante anexado com sucesso!</p>}
              </div>
            </div>

            <button 
              onClick={enviarWhatsApp} 
              className="w-full p-5 mt-4 neon-button rounded-lg font-bold"
            >
              Confirmar Agendamento
            </button>

          </div>
        </div>

        <footer className="mt-12 text-center border-t border-gray-800 pt-6">
          <p className="text-gray-500 text-sm mb-2 uppercase tracking-widest">Atendimento Pelotas e Região</p>
          <p className="text-2xl text-white font-bold tracking-tighter">53 984777613</p>
        </footer>
      </div>
    </div>
  );
}
