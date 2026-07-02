'use client';
import React, { useState } from 'react';
import { FaPlus, FaMinus } from 'react-icons/fa';

interface Disclosure {
  id: string;
  isOpen: boolean;
  question: string;
  ans: React.ReactNode;
}

const FaqComponent: React.FC = () => {
  const [disclosures, setDisclosures] = useState<Disclosure[]>([
    {
      id: '1',
      isOpen: true,
      question: 'What is GSM?',
      ans: (
        <div className="space-y-3">
          <p>
            GSM (Get Style Money) is a reward-based commerce ecosystem that
            allows users to earn rewards for shopping, sharing products, and
            participating in brand engagement activities.
          </p>
          <p>
            The platform combines cashback rewards, affiliate commerce,
            user-generated content, and blockchain-powered incentives into one
            ecosystem.
          </p>
        </div>
      ),
    },
    {
      id: '2',
      isOpen: false,
      question: 'How does GSM work for users?',
      ans: (
        <div className="space-y-3">
          <p>
            Users can browse partner brands, shop through GSM, and earn rewards
            for completed purchases.
          </p>
          <p>
            Users may also earn additional rewards by posting, sharing products,
            participating in campaigns, and engaging with the ecosystem.
          </p>
        </div>
      ),
    },
    {
      id: '3',
      isOpen: false,
      question: 'How does GSM help brands?',
      ans: (
        <div className="space-y-3">
          <p>
            GSM helps brands increase visibility, engagement, and customer
            participation through reward-driven commerce.
          </p>
          <p>
            Instead of relying only on traditional advertising, brands can
            leverage customers, influencers, and community engagement to
            generate additional exposure and conversions.
          </p>
        </div>
      ),
    },
    {
      id: '4',
      isOpen: false,
      question: 'How do early supporters benefit?',
      ans: (
        <div className="space-y-3">
          <p>
            Early participants gain access to the ecosystem before broader
            platform activation and token launch milestones.
          </p>
          <p>
            This includes early positioning within the GSM ecosystem, future
            platform participation opportunities, and access to upcoming
            reward-based features as the platform expands.
          </p>
        </div>
      ),
    },
    {
      id: '5',
      isOpen: false,
      question: 'How can users earn GSM rewards?',
      ans: (
        <>
          <p className="mb-3">Users may earn rewards through:</p>
          <ul className="list-disc space-y-2 pl-5 marker:text-[#ABABAB]">
            <li>Shopping through partner brands</li>
            <li>Participating in campaigns</li>
            <li>Sharing and promoting products</li>
            <li>Community engagement activities</li>
            <li>Future ecosystem reward opportunities</li>
          </ul>
        </>
      ),
    },
    {
      id: '6',
      isOpen: false,
      question: 'What is the GSM Token used for?',
      ans: (
        <>
          <p className="mb-3">
            The GSM token is designed to power participation across the
            ecosystem. Potential utility includes:
          </p>
          <ul className="list-disc space-y-2 pl-5 marker:text-[#ABABAB]">
            <li>Cashback rewards</li>
            <li>Campaign incentives</li>
            <li>Ecosystem participation</li>
            <li>Reward distribution</li>
            <li>Future marketplace and commerce integrations</li>
          </ul>
        </>
      ),
    },
    {
      id: '7',
      isOpen: false,
      question: 'How can brands join GSM?',
      ans: 'Brands interested in participating in the GSM ecosystem can apply through the platform or contact the GSM team directly for partnership opportunities.',
    },
    {
      id: '8',
      isOpen: false,
      question: 'Can I participate in the GSM presale?',
      ans: 'Yes. Eligible participants can join the GSM presale directly through the official GSM presale platform while allocations remain available.',
    },
    {
      id: '9',
      isOpen: false,
      question: 'How many GSM tokens are there?',
      ans: (
        <>
          <p className="mb-3">
            The GSM ecosystem has a maximum token supply of 20 billion GSM.
          </p>
          <p>
            Additional details regarding allocation, vesting, and ecosystem
            structure can be found in the GSM whitepaper.
          </p>
        </>
      ),
    },
    {
      id: '10',
      isOpen: false,
      question: 'Where can I download the GSM app?',
      ans: (
        <div className="space-y-3">
          <p>
            The GSM app ecosystem is currently expanding, with Android approval
            completed and major updates planned for both Android and iOS
            platforms.
          </p>
          <p>
            Official download links and updates will be announced through
            GSM&apos;s official channels.
          </p>
        </div>
      ),
    },
    {
      id: '11',
      isOpen: false,
      question: 'Why are people paying attention to GSM?',
      ans: (
        <div className="space-y-3">
          <p>
            GSM is combining cashback rewards, affiliate commerce, user
            engagement, and blockchain-powered incentives into a single
            ecosystem designed around real-world activity.
          </p>
          <p>
            As the platform expands its brand ecosystem and prepares for broader
            activation, GSM is positioning itself within the growing
            intersection of commerce, rewards, and Web3 participation.
          </p>
        </div>
      ),
    },
  ]);

  const handleClick = (id: string) => {
    setDisclosures((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, isOpen: !item.isOpen }
          : { ...item, isOpen: false },
      ),
    );
  };

  return (
    <div className="flex flex-col gap-5">
      {disclosures.map(({ id, isOpen, question, ans }) => (
        <React.Fragment key={id}>
          <div className="overflow-hidden rounded-[10px] border border-white/10 bg-[#0D0D0D] transition-all">
            <div
              onClick={() => handleClick(id)}
              className="flex cursor-pointer items-center justify-between px-6 py-5"
            >
              <h3 className="text-base font-medium text-white">{question}</h3>
              <span className="">
                {isOpen ? (
                  <FaMinus className="text-white" />
                ) : (
                  <FaPlus className="text-white" />
                )}
              </span>
            </div>
            <div
              className={`px-6 transition-all duration-300 ease-in-out ${
                isOpen ? 'max-h-[1200px] pb-5' : 'max-h-0 overflow-hidden'
              }`}
            >
              <div className="mt-3 whitespace-pre-line text-lg leading-relaxed text-[#ABABAB] sm:text-base">
                {typeof ans === 'string' ? <p>{ans}</p> : ans}
              </div>
            </div>
          </div>
        </React.Fragment>
      ))}
    </div>
  );
};

export default FaqComponent;
