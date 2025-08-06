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

interface TermsModalProps {
  children?: React.ReactNode;
  onAccept?: () => void;
  onCancel?: () => void;
}

export function TermsModal({ children, onAccept, onCancel }: TermsModalProps) {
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
        {children || <Button variant="outline">Kullanım Şartları</Button>}
      </DialogTrigger>
      <DialogContent className="flex flex-col gap-0 p-0 sm:max-h-[min(640px,80vh)] sm:max-w-lg [&>button:last-child]:top-3.5">
        <DialogHeader className="contents space-y-0 text-left">
          <DialogTitle className="border-b border-border px-6 py-4 text-base">
            Kullanım Şartları
          </DialogTitle>
          <div ref={contentRef} onScroll={handleScroll} className="overflow-y-auto">
            <DialogDescription asChild>
              <div className="px-6 py-4">
                <div className="space-y-4 [&_strong]:font-semibold [&_strong]:text-foreground">
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <p>
                        <strong>Şartların Kabulü</strong>
                      </p>
                      <p>
                        Bu web sitesine erişerek ve kullanarak, kullanıcılar bu Kullanım Şartları&apos;na uymayı ve bunlara bağlı kalmayı kabul ederler. Bu şartları kabul etmeyen kullanıcılar web sitesini kullanmayı derhal bırakmalıdır.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>Kullanıcı Hesabı Sorumlulukları</strong>
                      </p>
                      <p>
                        Kullanıcılar hesap bilgilerinin gizliliğini korumakla sorumludur. Bir kullanıcının hesabı altında gerçekleşen tüm aktiviteler hesap sahibinin tek sorumluluğundadır. Kullanıcılar yetkisiz hesap erişimi durumunda web sitesi yöneticilerini derhal bilgilendirmelidir.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>İçerik Kullanımı ve Kısıtlamalar</strong>
                      </p>
                      <p>
                        Web sitesi ve orijinal içeriği fikri mülkiyet yasaları ile korunmaktadır. Kullanıcılar web sitesi sahiplerinden açık yazılı izin almadan herhangi bir içeriği çoğaltamaz, dağıtamaz, değiştiremez, türev eserler oluşturamaz veya ticari olarak kullanamazlar.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>Sorumluluk Sınırlaması</strong>
                      </p>
                      <p>
                        Web sitesi içeriği &quot;olduğu gibi&quot; herhangi bir garanti verilmeksizin sağlanır. Web sitesi sahipleri, platformla kullanıcı etkileşimlerinden kaynaklanan doğrudan, dolaylı, tesadüfi, sonuçsal veya cezai zararlardan sorumlu tutulamaz.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>Kullanıcı Davranış İlkeleri</strong>
                      </p>
                      <ul className="list-disc pl-6">
                        <li>Zararlı veya kötü amaçlı içerik yüklememe</li>
                        <li>Diğer kullanıcıların haklarına saygı gösterme</li>
                        <li>Web sitesi işlevselliğini bozabilecek aktivitelerden kaçınma</li>
                        <li>Geçerli yerel ve uluslararası yasalara uyma</li>
                      </ul>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>Şartlarda Değişiklik</strong>
                      </p>
                      <p>
                        Web sitesi bu şartları herhangi bir zamanda değiştirme hakkını saklı tutar. Değişikliklerden sonra web sitesinin kullanılmaya devam edilmesi yeni şartların kabul edildiği anlamına gelir.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>Fesih Maddesi</strong>
                      </p>
                      <p>
                        Web sitesi, bu şartların ihlali veya yönetim tarafından uygun görülen başka bir nedenle önceden haber vermeksizin kullanıcı erişimini sonlandırabilir veya askıya alabilir.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>Geçerli Hukuk</strong>
                      </p>
                      <p>
                        Bu şartlar, web sitesinin öncelikli olarak faaliyet gösterdiği yargı yetkisinin yasalarına tabidir ve hukuk kuralları çelişkisi dikkate alınmaz.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>İletişim</strong>
                      </p>
                      <p>
                        Bu kullanım şartları hakkında sorularınız varsa lütfen bizimle iletişime geçin. Güncellemeler ve değişiklikler düzenli olarak bu sayfada yayınlanacaktır.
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
              Kabul etmeden önce tüm şartları okuyun.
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