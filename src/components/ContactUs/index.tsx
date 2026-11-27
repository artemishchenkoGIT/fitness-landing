import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';

import ContactsUsPageGraphic from '@/assets/ContactUsPageGraphic.png';
import { type ContactFormType, contactSchema } from '@/utils/contactSchema';
import Heading from '@/utils/Heading';
import {
  baseMotion,
  slideLeft,
  slideRight,
  slideUp,
} from '@/utils/motionPresets';

import TextInput from '../FormElements/TextInput';

function ContactUs() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
    reset,
  } = useForm<ContactFormType>({
    resolver: zodResolver(contactSchema),
    mode: 'onTouched',
  });

  const onSubmit = (data: ContactFormType) => {
    console.log(data);
    reset();
  };

  return (
    <section id="contactus" className="mx-auto w-5/6 pb-32 pt-24">
      <motion.div
        {...baseMotion}
        transition={{ duration: 0.5 }}
        variants={slideUp}
        className="md:w-3/5"
      >
        <Heading>
          <span className="text-primary-500">JOIN NOW</span>TO GET IN SHAPE
        </Heading>
        <p className="my-5">
          Congue adipiscing risus commodo placerat. Tellus et in feugiat sapien
          vel rhoncus. Placerat at in enim pellentesque. Nulla adipiscing leo
          egestas nisi elit risus sit.
        </p>
      </motion.div>
      <div className="mt-10 justify-between gap-8 md:flex">
        <motion.div
          {...baseMotion}
          transition={{ duration: 0.5 }}
          variants={slideLeft}
          className="mt-10 basis-3/5 md:mt-0"
        >
          <form className="relative z-2" onSubmit={handleSubmit(onSubmit)}>
            <TextInput
              placeholder="name"
              register={register('name')}
              error={errors.name}
            />
            <TextInput
              type="email"
              register={register('email')}
              error={errors.email}
              placeholder="email"
            />
            <TextInput
              className="resize-none"
              type="textarea"
              placeholder="message"
              error={errors.message}
              register={register('message')}
            />
            <button
              className="cursor-pointer mt-5 rounded-lg bg-secondary-500 px-20 py-3 animate hover:text-white"
              type="submit"
            >
              Submit
            </button>
            {isSubmitSuccessful && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-4 text-green-600 text-center font-semibold"
              >
                Your message has been send successfully!
              </motion.p>
            )}
          </form>
        </motion.div>
        <motion.div
          {...baseMotion}
          transition={{ duration: 0.5 }}
          variants={slideRight}
          className="mt-10 basis-2/5 md:mt-0"
        >
          <div className="w-full relative before:absolute before:-bottom-20 before:-right-10 before:z-1 md:before:content-(--content-evolvetext)">
            <img
              src={ContactsUsPageGraphic}
              alt="Contacts Us Page Graphic"
              className="w-full relative z-2"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default ContactUs;
