import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Newsletter from '../components/Newsletter/Newsletter';
import { usePageMeta } from '../hooks/usePageMeta';
import './AboutPage.css';

export default function AboutPage() {
  usePageMeta('عن البساطة', 'البساطة ليست أن نعيش أقل، بل أن نفهم أكثر.');
  return (
    <div className="about-page fade-up">
      <header className="page-header">
        <div className="container">
          <span className="en-label page-header__eyebrow">ABOUT AL BASATA</span>
          <h1 className="page-header__title">عن البساطة</h1>
          <p className="page-header__desc">
            «في البساطة جمال، وفي الوعي حياة.»
          </p>
        </div>
      </header>

      <section className="about-manifesto">
        <div className="reading-container">
          <blockquote className="about-manifesto__quote">
            «البساطة ليست أن نعيش أقل، بل أن نفهم أكثر. هي مساحة نبحث فيها عن الوعي، ونحاول من خلالها فهم أنفسنا والحياة من حولنا.»
          </blockquote>

          <div className="about-manifesto__body">
            <p>
              وُلدت «البساطة | AL BASATA» من حاجة حقيقية إلى التمهل في عالم يركض بلا توقف. بدأنا كمساحة هادئة على منصات التواصل الاجتماعي، نشارك فيها أفكاراً وتأملات تلامس الروح والعقل بعيداً عن الضجيج والسطحية.
            </p>
            <p>
              نؤمن أن الوعي ليس ترفاً فكرياً، بل هو ضرورة يومية لنعيش بسلام مع أنفسنا ومع الآخرين. لذلك، نكتب في علم النفس، أسرار الوعي، التأملات القرآنية، وفلسفة الحياة بأسلوب سلس وعميق يجمع بين المعرفة والسكينة.
            </p>
            <p>
              هدفنا في هذه المجلة الرقمية أن نمنحك دقائق من الصفاء كلما زرتنا؛ دقائق تعيدك إلى نفسك، وتذكرك بأن المعنى الحقيقي للحياة يكمن غالباً في أبسط تفاصيلها.
            </p>
          </div>

          <div className="about-manifesto__cta">
            <Link to="/articles" className="btn-primary">
              <span>ابدأ القراءة الآن</span>
              <ArrowLeft size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
