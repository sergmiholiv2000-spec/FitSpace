import { Link } from 'react-router-dom';
import { buttonClass } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';

export function NotFoundPage() {
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 620, textAlign: 'center' }}>
        <span className="eyebrow" style={{ justifyContent: 'center' }}>
          404
        </span>
        <h1 className="h2" style={{ marginTop: 16 }}>
          Такой страницы нет
        </h1>
        <p className="lead" style={{ margin: '16px auto 28px' }}>
          Возможно, ссылка устарела. Вернитесь на главную или откройте кабинет — там
          всё на месте.
        </p>
        <div
          className="row"
          style={{ gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <Link to="/" className={buttonClass('primary', 'lg')}>
            На главную
            <Icon name="arrowRight" size={17} />
          </Link>
          <Link to="/dashboard/trainer" className={buttonClass('outline', 'lg')}>
            Кабинет тренера
          </Link>
        </div>
      </div>
    </section>
  );
}
