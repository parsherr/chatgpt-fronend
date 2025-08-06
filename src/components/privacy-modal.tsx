"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useRef, useState } from "react";

interface PrivacyModalProps {
  children?: React.ReactNode;
  onAccept?: () => void;
  onCancel?: () => void;
}

export function PrivacyModal({ children, onAccept, onCancel }: PrivacyModalProps) {
  const [hasReadToBottom, setHasReadToBottom] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    const content = contentRef.current;
    if (!content) return;

    const scrollPercentage = content.scrollTop / (content.scrollHeight - content.clientHeight);
    if (scrollPercentage >= 0.99 && !hasReadToBottom) {
      setHasReadToBottom(true);
    }
  };

  const handleAccept = () => {
    onAccept?.();
  };

  const handleCancel = () => {
    onCancel?.();
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        {children || <Button variant="outline">Gizlilik Politikası</Button>}
      </DialogTrigger>
      <DialogContent className="flex flex-col gap-0 p-0 sm:max-h-[min(640px,80vh)] sm:max-w-lg [&>button:last-child]:top-3.5">
        <DialogHeader className="contents space-y-0 text-left">
          <DialogTitle className="border-b border-border px-6 py-4 text-base">
            Gizlilik Politikası
          </DialogTitle>
          <div ref={contentRef} onScroll={handleScroll} className="overflow-y-auto">
            <DialogDescription asChild>
              <div className="px-6 py-4">
                <div className="space-y-4 [&_strong]:font-semibold [&_strong]:text-foreground">
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <p>
                        <strong>Bilgi Toplama ve Kullanımı</strong>
                      </p>
                      <p>
                        Hizmetlerimizi size sağlamak için kişisel bilgilerinizi toplarız. Bu bilgiler ad, e-posta adresi, telefon numarası ve hesap tercihleri gibi verileri içerebilir. Bu veriler yalnızca hizmet kalitesini artırmak ve size daha iyi deneyim sunmak için kullanılır.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>Çerezler ve Takip Teknolojileri</strong>
                      </p>
                      <p>
                        Web sitemiz, kullanıcı deneyimini geliştirmek için çerezler kullanır. Bu çerezler site navigasyonunu, tercihlerinizi ve oturum bilgilerinizi kaydetmek için kullanılır. Çerez ayarlarınızı tarayıcınızdan yönetebilirsiniz.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>Bilgi Paylaşımı</strong>
                      </p>
                      <p>
                        Kişisel bilgilerinizi üçüncü taraflarla paylaşmayız, satmayız veya kiralamayız. İstisna durumlar yasal zorunluluklar, güvenlik endişeleri veya hizmet sağlayıcılarımızla sınırlı paylaşımlardır.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>Veri Güvenliği</strong>
                      </p>
                      <p>
                        Verilerinizin güvenliği bizim için önceliklidir. Endüstri standardı şifreleme ve güvenlik protokolleri kullanarak bilgilerinizi koruruz. Ancak internet üzerinden veri iletiminin %100 güvenli olduğunu garanti edemeyiz.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>Kullanıcı Hakları</strong>
                      </p>
                      <ul className="list-disc pl-6">
                        <li>Kişisel verilerinize erişim hakkı</li>
                        <li>Yanlış bilgilerin düzeltilmesi hakkı</li>
                        <li>Verilerinizin silinmesini talep etme hakkı</li>
                        <li>Veri işlemeye itiraz etme hakkı</li>
                        <li>Verilerinizin taşınabilirliği hakkı</li>
                      </ul>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>Çocukların Gizliliği</strong>
                      </p>
                      <p>
                        Hizmetlerimiz 13 yaş altı çocuklara yönelik değildir. Bilerek 13 yaş altı çocuklardan kişisel bilgi toplamayız. Eğer böyle bir durumla karşılaşırsak, verileri derhal sileriz.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>Veri Saklama</strong>
                      </p>
                      <p>
                        Kişisel verilerinizi yalnızca gerekli olduğu süre boyunca saklarız. Hesabınızı sildiğinizde, yasal yükümlülüklerimiz dışında verileriniz silinir.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>Politika Değişiklikleri</strong>
                      </p>
                      <p>
                        Bu gizlilik politikasını zaman zaman güncelleyebiliriz. Önemli değişiklikler olduğunda sizi e-posta yoluyla veya web sitemiz üzerinden bilgilendireceğiz.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>İletişim Bilgileri</strong>
                      </p>
                      <p>
                        Gizlilik politikamız hakkında sorularınız varsa veya haklarınızı kullanmak istiyorsanız, lütfen bizimle iletişime geçin. Size en kısa sürede yanıt vereceğiz.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </DialogDescription>
          </div>
        </DialogHeader>
        <DialogFooter className="border-t border-border px-6 py-4 sm:items-center">
          {!hasReadToBottom && (
            <span className="grow text-xs text-muted-foreground max-sm:text-center">
              Kabul etmeden önce tüm politikayı okuyun.
            </span>
          )}
          <DialogClose asChild>
            <Button type="button" variant="outline" onClick={handleCancel}>
              İptal
            </Button>
          </DialogClose>
          <DialogClose asChild>
            <Button type="button" disabled={!hasReadToBottom} onClick={handleAccept}>
              Kabul Ediyorum
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
} 