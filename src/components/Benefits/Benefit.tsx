import { motion } from 'framer-motion';

import ActionButton from '@/utils/ActionButton';
import { baseMotion, slideUp, withDelay } from '@/utils/motionPresets';

import type { BenefitType } from '@/types/type';

type BenefitProps = BenefitType & { index: number };

function Benefit({ icon, title, description, index }: BenefitProps) {
  return (
    <motion.div
      {...baseMotion}
      variants={slideUp}
      transition={withDelay(index)}
      className="mt-5 rounded-md border-2 border-gray-100 px-5 py-16 text-center"
    >
      <div className="mb-4 flex justify-center">
        <div className="bg-primary-100 rounded-full border-2 border-gray-100 p-4">
          {icon}
        </div>
      </div>
      <h4 className="font-bold">{title}</h4>
      <p className="my-3">{description}</p>
      <ActionButton
        className="animate text-primary-500 hover:text-secondary-500 cursor-pointer text-sm font-bold underline"
        variant="link"
        to="contactus"
      >
        Learn More
      </ActionButton>
    </motion.div>
  );
}

export default Benefit;
