import { useEffect, useState } from 'react';

const CATEGORIES = [
  { name: 'AI', code: 'cs.AI' },
  { name: 'NLP', code: 'cs.CL' },
  { name: 'Vision', code: 'cs.CV' },
  { name: 'Robotics', code: 'cs.RO' },
  { name: 'ML', code: 'cs.LG' },
  { name: 'Networking', code: 'cs.NI' },
  { name: 'Systems', code: 'cs.OS' },
  { name: 'HCI', code: 'cs.HC' }
];

const ArxivFeed = ({searchQuery}) => {
    const [papers, setPapers] = useState([]);
    const [activeTag, setActiveTag] = useState('cs.AI');

    useEffect(() => {
    const fetchPapers = async () => {
        const query = searchQuery.trim()
        ? `all:${searchQuery} AND cat:${activeTag}`
        : `cat:${activeTag}`;

        const res = await fetch(
        `https://export.arxiv.org/api/query?search_query=${encodeURIComponent(query)}&start=0&max_results=6&sortBy=submittedDate&sortOrder=descending`
        );

        const text = await res.text();

        const parser = new DOMParser();
        const xml = parser.parseFromString(text, 'text/xml');
        const entries = Array.from(xml.querySelectorAll('entry')).map((entry) => ({
        title: entry.querySelector('title')?.textContent?.trim(),
        link: entry.querySelector('id')?.textContent,
        summary: entry.querySelector('summary')?.textContent?.trim(),
        }));

        setPapers(entries);
    };

    fetchPapers();
    }, [activeTag, searchQuery]);


  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-4">
        <br/>
        {CATEGORIES.map((tag) => (
          <button
            key={tag.code}
            onClick={() => setActiveTag(tag.code)}
            className={`px-3 py-1 rounded-full text-sm font-medium transition ${
              activeTag === tag.code
                ? 'bg-indigo-700 text-white'
                : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
            }`}
          >
            {tag.name}
          </button>
        ))}
      </div>

      {papers.map((paper, idx) => (
        <a
          href={paper.link}
          target="_blank"
          rel="noopener noreferrer"
          key={idx}
          className="block border rounded p-4 mb-4 hover:shadow transition"
        >
          <h2 className="text-lg font-semibold text-indigo-700">{paper.title}</h2>
          <p className="text-gray-600 mt-2 text-sm">{paper.summary.slice(0, 300)}...</p>
        </a>
      ))}
    </div>
  );
};

export default ArxivFeed;
