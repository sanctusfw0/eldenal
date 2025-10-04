import React, { useState } from 'react';
import { X, Phone, MessageCircle, Copy, Check } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { useToast } from '../hooks/use-toast';

const ContactModal = ({ seller, type, onClose }) => {
  const [message, setMessage] = useState('');
  const [phoneVisible, setPhoneVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    // Mock sending message
    toast({
      title: "Mesaj Gönderildi!",
      description: `${seller.name} adlı satıcıya mesajınız iletildi.`,
    });
    
    onClose();
  };

  const handleShowPhone = () => {
    setPhoneVisible(true);
    toast({
      title: "Telefon Numarası Gösteriliyor",
      description: "Satıcıyı arayarak daha hızlı iletişim kurabilirsiniz.",
    });
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(seller.phone);
      setCopied(true);
      toast({
        title: "Kopyalandı!",
        description: "Telefon numarası panoya kopyalandı.",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast({
        title: "Hata",
        description: "Telefon numarası kopyalanamadı.",
      });
    }
  };

  const handleCallPhone = () => {
    window.location.href = `tel:${seller.phone}`;
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-gray-900">
            {type === 'call' ? 'Telefon ile İletişim' : 'Mesaj Gönder'}
          </DialogTitle>
        </DialogHeader>

        {/* Seller Info */}
        <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
          <img
            src={seller.avatar}
            alt={seller.name}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <p className="font-medium text-gray-900">{seller.name}</p>
            <p className="text-sm text-gray-600">Satıcı</p>
          </div>
        </div>

        {type === 'call' ? (
          /* Phone Contact */
          <div className="space-y-4">
            <div className="text-center py-4">
              {!phoneVisible ? (
                <div className="space-y-4">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                    <Phone className="h-8 w-8 text-green-600" />
                  </div>
                  <p className="text-gray-600">
                    Satıcının telefon numarasını görmek için tıklayın
                  </p>
                  <Button 
                    onClick={handleShowPhone}
                    className="bg-green-600 hover:bg-green-700 text-white"
                  >
                    Telefon Numarasını Göster
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                    <Phone className="h-8 w-8 text-green-600" />
                  </div>
                  
                  <div className="bg-white border-2 border-gray-200 rounded-lg p-4">
                    <Label className="text-sm text-gray-600">Telefon Numarası</Label>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-lg font-mono font-bold text-gray-900">
                        {seller.phone}
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleCopyPhone}
                        className="ml-2"
                      >
                        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>

                  <div className="flex space-x-3">
                    <Button 
                      onClick={handleCallPhone}
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                    >
                      <Phone className="h-4 w-4 mr-2" />
                      Ara
                    </Button>
                    <Button 
                      onClick={handleCopyPhone}
                      variant="outline"
                      className="flex-1"
                    >
                      <Copy className="h-4 w-4 mr-2" />
                      Kopyala
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Message Contact */
          <form onSubmit={handleSendMessage} className="space-y-4">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
              <MessageCircle className="h-8 w-8 text-blue-600" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="message">Mesajınız</Label>
              <Textarea
                id="message"
                placeholder="Merhaba, ürününüz hakkında bilgi almak istiyorum..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                className="resize-none"
                required
              />
            </div>

            <div className="text-xs text-gray-500">
              💡 İpucu: Kibarlık her zaman işinizi kolaylaştırır!
            </div>

            <div className="flex space-x-3">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="flex-1"
              >
                İptal
              </Button>
              <Button 
                type="submit"
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                disabled={!message.trim()}
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                Gönder
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default ContactModal;