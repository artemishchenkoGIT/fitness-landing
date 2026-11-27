import { motion } from 'framer-motion';

import BenefitsPageGraphic from '@/assets/BenefitsPageGraphic.png';
import ActionButton from '@/utils/ActionButton';
import { benefits } from '@/utils/benefitData';
import Heading from '@/utils/Heading';
import { baseMotion, slideLeft, slideRight } from '@/utils/motionPresets';

import Benefit from './Benefit';

function Benefits() {
  return (
    <section id="benefits" className="mx-auto min-h-full w-5/6 py-20">
      <motion.div
        {...baseMotion}
        transition={{ duration: 0.5 }}
        variants={slideLeft}
        className="md:my-5 md:w-3/5"
      >
        <Heading>MORE THAN JUST GYM.</Heading>
        <p className="my-5 text-sm">
          We provide world class fitness equipment, trainers and classes to get
          you to your ultimate fitness goals with ease. We provide true care
          into each and every member.
        </p>
      </motion.div>
      <motion.div className="mt-5 items-center justify-between gap-8 md:flex">
        {benefits.map((benefit, index) => (
          <Benefit key={benefit.title} {...benefit} index={index} />
        ))}
      </motion.div>
      <motion.div className="mt-16 items-center justify-between gap-20 md:mt-28 md:flex">
        <motion.div
          {...baseMotion}
          transition={{ duration: 0.5 }}
          variants={slideLeft}
          className="flex-1"
        >
          <img
            className="mx-auto"
            src={BenefitsPageGraphic}
            alt="Benefits Page Graphic"
          />
        </motion.div>
        <motion.div
          {...baseMotion}
          transition={{ duration: 0.5 }}
          variants={slideRight}
          className="relative flex-1"
        >
          <div className="before:absolute before:-top-20 before:left-0 before:z-1 before:hidden before:content-(--content-abstractwaves) before:md:block">
            <Heading>
              MILLIONS OF HAPPY MEMBERS GETTING
              <span className="text-primary-500">FIT</span>
            </Heading>
          </div>
          <div>
            <p className="my-5">
              Nascetur aenean massa auctor tincidunt. Iaculis potenti amet
              egestas ultrices consectetur adipiscing ultricies enim. Pulvinar
              fames vitae vitae quis. Quis amet vulputate tincidunt at in nulla
              nec. Consequat sed facilisis dui sit egestas ultrices tellus.
              Ullamcorper arcu id pretium sapien proin integer nisl. Felis orci
              diam odio.
            </p>
            <p className="mb-5">
              Fringilla a sed at suspendisse ut enim volutpat. Rhoncus vel est
              tellus quam porttitor. Mauris velit euismod elementum arcu neque
              facilisi. Amet semper tortor facilisis metus nibh. Rhoncus sit
              enim mattis odio in risus nunc.
            </p>
          </div>
          <div className="mt-16 flex flex-wrap items-center justify-center gap-8 md:justify-between">
            <ActionButton variant="button">Join Now</ActionButton>
            <div className="relative before:z-[-1] before:content-(--content-sparkles)"></div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Benefits;
