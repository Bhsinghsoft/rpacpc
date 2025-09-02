import Image from "next/image";
import Link from "next/link";

interface ApiCardProps {
  title: string;
  description: string;
  credit: string;
  isSubscribed: boolean;
  onSubscribe: () => void;
}

export default function ApiCard({
  title,
  description,
  credit,
  isSubscribed,
  onSubscribe,
}: ApiCardProps) {

  


  
  return (
    <div className="cat-box bg-white rounded-xl overflow-hidden relative shadow-md">
      <div className="flex items-start justify-between">
        <div className="p-4 bg-light">
          <Image src="/images/card-icon.svg" alt="icon" width={40} height={40} />
        </div>
        <div className="pr-5 pt-3">
          <span className="text-yellow font-medium block mb-1">
            Credit {credit}
          </span>
          <button
            type="button"
            className={`font-medium text-white text-[18px] ${
              isSubscribed ? "bg-green" : "bg-blue"
            } rounded-lg px-5 py-1 cursor-pointer`}
            onClick={!isSubscribed ? onSubscribe : undefined}
          >
            {isSubscribed ? "Subscribed" : "Subscribe"}
          </button>
        </div>
      </div>
      <div className="p-7">
        <h4 className="text-[20px] font-medium text-black mb-3">{title}</h4>
        <p className="text-[#6D6D6D] font-normal">{description}</p>
        <div className="flex items-center gap-10 pt-5">
          <Link href="/sandbox">
            <span className="text-[20px] font-medium text-black py-4 px-7 bg-light rounded-lg">
              Try
            </span>
          </Link>
          <a
            href="#"
            className="text-[20px] font-medium text-black hover:text-[#1974BB]"
          >
            Learn More
          </a>
        </div>
      </div>
    </div>
  );
}
