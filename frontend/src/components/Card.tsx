type CardProps = {
  icon: string;
  title: string;
  description: string;
  number: string;
};

const Card = ({ icon, title, description, number }: CardProps) => {
  return (
    <div className="group rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-white/[0.07]">
      <div className="flex items-center justify-between">
        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-violet-500/10 text-3xl">
          {icon}
        </div>

        <span className="text-sm font-medium text-gray-600">
          {number}
        </span>
      </div>

      <h3 className="mt-7 text-xl font-semibold text-white">
        {title}
      </h3>

      <p className="mt-3 leading-7 text-gray-400">
        {description}
      </p>

      <div className="mt-6 h-1 w-12 rounded-full bg-violet-500 transition-all duration-300 group-hover:w-20" />
    </div>
  );
};

export default Card;
