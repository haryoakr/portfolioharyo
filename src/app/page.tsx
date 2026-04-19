import Image from "next/image";
import { TextAnimate } from "@/components/ui/text-animate";
import localFont from "next/font/local";
const myFont = localFont({
  src: "../fonts/Haroopath.otf",
});

const myFont2 = localFont({
  src: "../fonts/vcr.ttf",
});

export default function Home() {
  return (
    <div className="">
      <main>
        <section className="py-16 bg-gray-50">
          <TextAnimate
            animation="blurInUp"
            by="character"
            duration={5}
            className={`pt-40 px-20 text-6xl flex justify-center item-center ${myFont.className}`}
          >
            Haryo Aktsar
          </TextAnimate>
          <div
            className={`pt-30 flex justify-center text-2xl ${myFont2.className}`}
          >
            Web Developer
          </div>
        </section>

        <section className={`py-16 bg-gray-50 ${myFont2.className}`}>
          <div
            className={`flex justify-center pt-30 pb-20 text-4xl ${myFont2.className}`}
          >
            My Selected Projects
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="lg:grid lg:grid-cols-2 lg:gap-8 lg:items-center">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  Vocabulariouz App
                </h2>
                <p className="mt-3 max-w-3xl text-lg text-gray-500">
                  Laravel, MySQL, Bulk Input, Bootsrap
                </p>
              </div>
              <div className="mt-8 lg:mt-0 flex justify-center lg:justify-end">
                <a
                  href="https://vocabulariouz-master-5cprmn.free.laravel.cloud/vocab"
                  target="_blank"
                  className="cursor-pointer"
                >
                  <button className="text-lg rounded-full cursor-pointer">
                    View website {">"}
                  </button>
                </a>
              </div>
            </div>
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
            <div className="lg:grid lg:grid-cols-2 lg:gap-8 lg:items-center">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  Rekomendasi Jurnal App
                </h2>
                <p className="mt-3 max-w-3xl text-lg text-gray-500">
                  Laravel, PostgreSQL, Sastrawi, Pre-processing Text
                </p>
              </div>
              <div className="mt-8 lg:mt-0 flex justify-center lg:justify-end">
                <a
                  href="https://smbsm-main-hf65vz.free.laravel.cloud/skripsi"
                  target="_blank"
                  className="cursor-pointer"
                >
                  <button className="text-lg rounded-full cursor-pointer">
                    View website {">"}
                  </button>
                </a>
              </div>
            </div>
          </div>

        </section>
      </main>
    </div>
  );
}
