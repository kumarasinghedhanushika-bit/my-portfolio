import { motion, useReducedMotion } from "framer-motion";

const Str = ({ children }) => <span className="text-lime-300">"{children}"</span>;
const Key = ({ children }) => <span className="text-emerald-300">{children}</span>;

const List = ({ items }) => (
<>
[
{items.map((item, i) => (
    <span key={item}>
    <Str>{item}</Str>
    {i < items.length - 1 && ", "}
    </span>
))}
]
</>
);

export default function CodeCard() {
const reduceMotion = useReducedMotion();

const lines = [
<><span className="text-green-500">const</span> developer = {"{"}</>,
<>{"  "}<Key>name</Key>: <Str>Krishani</Str>,</>,
<>{"  "}<Key>education</Key>: <Str>HNDIT, SLIATE Gampaha</Str>,</>,
<>{"  "}<Key>stack</Key>: <List items={["Java", "Spring Boot", "React", "MongoDB"]} />,</>,
<>{"  "}<Key>strengths</Key>: <List items={["Problem solving", "Teamwork"]} />,</>,
<>{"  "}<Key>openTo</Key>: <Str>IT Internship</Str>,</>,
<>{"};"}</>,
];

return (
<motion.div
    whileHover={reduceMotion ? undefined : { y: -6 }}
    transition={{ duration: 0.3 }}
    className="w-full max-w-lg mx-auto md:mx-0 overflow-hidden rounded-2xl border border-emerald-400/20 bg-[#08221a] shadow-2xl shadow-emerald-500/10"
>
    <div className="flex items-center gap-2 border-b border-emerald-400/15 px-5 py-3">
    <span className="h-3 w-3 rounded-full bg-red-400/80" />
    <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
    <span className="h-3 w-3 rounded-full bg-green-400/80" />
    <span className="ml-3 font-mono text-xs text-emerald-100/60">krishani</span>
    </div>

    <pre className="p-5 font-mono text-sm leading-7 text-emerald-50 whitespace-pre-wrap break-words">
    <code>
        {lines.map((line, i) => (
        <div key={i} className="flex">
            <span className="w-7 shrink-0 select-none text-emerald-100/30">{i + 1}</span>
            <span className="min-w-0 flex-1">{line}</span>
        </div>
        ))}
    </code>
    </pre>
</motion.div>
);
}