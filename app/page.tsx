"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/utils/supabase/client";
import Image from "next/image";
import Link from "next/link";
import { 
  Star, 
  Clapperboard, 
  Users, 
  Play,
  Menu,
  Heart,
  MessageCircle,
  X,
  Mail,
  MapPin
} from "lucide-react";
import styles from "./page.module.css";

import { FaFacebook, FaWhatsapp, FaInstagram, FaTiktok } from 'react-icons/fa';
import { SiDavinciresolve } from 'react-icons/si';

import heroBg from '../public/hero-bg.webp';
import servicesBanner from '../public/services-banner.webp';

type PortfolioProject = {
  id: string;
  title: string;
  category: string;
  video_url: string;
  thumbnail_url: string;
};

type ClientReview = {
  id: string;
  name: string;
  text: string;
  rating: number;
  is_approved: boolean;
  created_at: string;
};

export default function Home() {
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [reviews, setReviews] = useState<ClientReview[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [newReview, setNewReview] = useState({ name: '', text: '', rating: 5 });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMsg, setSubmitMsg] = useState<{ kind: 'success' | 'error'; text: string } | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isProjectsLoading, setIsProjectsLoading] = useState(true);
  const [isReviewsLoading, setIsReviewsLoading] = useState(true);
  const [projectsError, setProjectsError] = useState('');
  const [reviewsError, setReviewsError] = useState('');

  useEffect(() => {
    if (!isMenuOpen && !isReviewModalOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setIsMenuOpen(false);
      setIsReviewModalOpen(false);
      setSubmitMsg(null);
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isMenuOpen, isReviewModalOpen]);

  useEffect(() => {
    let active = true;

    const fetchProjects = async () => {
      try {
        const { data, error } = await supabase
          .from('projects')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;
        if (active) setProjects(data ?? []);
      } catch (error: unknown) {
        console.error("Could not load projects:", error);
        if (active) setProjectsError("Projects could not be loaded. Please try again later.");
      } finally {
        if (active) setIsProjectsLoading(false);
      }
    };

    const fetchReviews = async () => {
      try {
        const { data, error } = await supabase
          .from('reviews')
          .select('*')
          .eq('is_approved', true)
          .order('created_at', { ascending: false });
        
        if (error) throw error;
        if (active) setReviews(data ?? []);
      } catch (error: unknown) {
        console.error("Could not load reviews:", error);
        if (active) setReviewsError("Reviews could not be loaded. Please try again later.");
      } finally {
        if (active) setIsReviewsLoading(false);
      }
    };

    fetchProjects();
    fetchReviews();

    return () => {
      active = false;
    };
  }, []);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMsg(null);

    try {
      const { error } = await supabase.from('reviews').insert({
        name: newReview.name.trim(),
        text: newReview.text.trim(),
        rating: Number(newReview.rating),
        is_approved: false
      });

      if (error) throw error;

      setSubmitMsg({
        kind: 'success',
        text: 'Thank you. Your review was submitted and will appear after it is approved.'
      });
      setNewReview({ name: '', text: '', rating: 5 });
    } catch (error: unknown) {
      console.error("Could not submit review:", error);
      setSubmitMsg({
        kind: 'error',
        text: 'Your review could not be submitted. Please try again later or contact the studio directly.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <button
          className={styles.menuToggle}
          type="button"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        <nav
          id="primary-navigation"
          className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ""}`}
          aria-label="Primary navigation"
        >
          <Link href="#home" className={`${styles.navLink} ${styles.active}`} onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link href="#about" className={styles.navLink} onClick={() => setIsMenuOpen(false)}>About</Link>
          <Link href="#services" className={styles.navLink} onClick={() => setIsMenuOpen(false)}>Services</Link>
          <Link href="#portfolio" className={styles.navLink} onClick={() => setIsMenuOpen(false)}>Portfolio</Link>
          <Link href="#reviews" className={styles.navLink} onClick={() => setIsMenuOpen(false)}>Reviews</Link>
          <Link href="#contact" className={styles.navLink} onClick={() => setIsMenuOpen(false)}>Contact</Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className={styles.heroSection}>
        <div className={styles.heroImageWrapper}>
          <Image 
            src={heroBg} 
            alt="Illustrated portrait of Sumanan with S Square Studio video-editing artwork"
            className={styles.heroImgResponsive}
            loading="eager"
          />
        </div>

        {/* Action Section */}
        <div className={styles.actionSection}>
          <div className={styles.heroButtons}>
            <Link className={styles.btnPrimary} href="#portfolio">
              <Play size={16} fill="currentColor" aria-hidden="true" />
              VIEW MY WORK
            </Link>
            <Link className={styles.btnSecondary} href="#contact">
              START A PROJECT
            </Link>
          </div>
          <div className={styles.followMe}>
            <span className={styles.followText} style={{ fontSize: '0.8rem' }}>FOLLOW ME</span>
            <div className={styles.socialIcons}>
              <a aria-label="S Square Studio on Instagram" href="https://www.instagram.com/stud.iossquare?igsh=MTZ1c3Z3ZGMxNWFxaw==" target="_blank" rel="noopener noreferrer" className={`${styles.socialIconBtn} ${styles.ig}`} style={{ width: '30px', height: '30px', fontSize: '1.1rem' }}><FaInstagram aria-hidden="true" /></a>
              <a aria-label="S Square Studio on TikTok" href="https://www.tiktok.com/@s.square562?_r=1&_t=ZS-97qwHQbGMOQ" target="_blank" rel="noopener noreferrer" className={`${styles.socialIconBtn} ${styles.tk}`} style={{ width: '30px', height: '30px', fontSize: '1.1rem' }}><FaTiktok aria-hidden="true" /></a>
              <a aria-label="S Square Studio on WhatsApp" href="https://whatsapp.com/channel/0029Vb6EUyPIiRootljmTJ2h" target="_blank" rel="noopener noreferrer" className={`${styles.socialIconBtn} ${styles.wa}`} style={{ width: '30px', height: '30px', fontSize: '1.1rem' }}><FaWhatsapp aria-hidden="true" /></a>
              <a aria-label="S Square Studio on Facebook" href="https://www.facebook.com/profile.php?id=61582335014918" target="_blank" rel="noopener noreferrer" className={`${styles.socialIconBtn} ${styles.fb}`} style={{ width: '30px', height: '30px', fontSize: '1.1rem' }}><FaFacebook aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={styles.about}>
        <div className={styles.aboutContent}>
          <div className={styles.sectionSubtitle}>About Me</div>
          <h2 className={`${styles.aboutName} ${styles.heading}`}>Hi, I&apos;m Sumanan</h2>
          <p className={styles.aboutDesc}>
            Professional Video Editor & Colorist with 5+ years of experience. I specialize in cinematic editing, color grading, sound design and creating visual stories that connect with people.
          </p>
          <div className={styles.stats}>
            <div className={styles.statItem}>
              <Star className={styles.statIcon} size={32} />
              <div>
                <span className={styles.statValue}>5+</span>
                <span className={styles.statLabel}>Years Experience</span>
              </div>
            </div>
            <div className={styles.statItem}>
              <Clapperboard className={styles.statIcon} size={32} />
              <div>
                <span className={styles.statValue}>200+</span>
                <span className={styles.statLabel}>Projects Completed</span>
              </div>
            </div>
            <div className={styles.statItem}>
              <Users className={styles.statIcon} size={32} />
              <div>
                <span className={styles.statValue}>100+</span>
                <span className={styles.statLabel}>Happy Clients</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Works */}
      <section id="portfolio">
        <div className={styles.sectionHeader}>
          <div className={styles.sectionSubtitle}>Recent Works</div>
        </div>
        {!selectedCategory ? (
          <div className={styles.categoryGrid}>
            {isProjectsLoading ? (
              <p className={styles.emptyState} role="status">Loading portfolio projects...</p>
            ) : projectsError ? (
              <p className={styles.errorState} role="alert">{projectsError}</p>
            ) : projects.length === 0 ? (
              <div style={{ padding: '40px', textAlign: 'center', width: '100%', color: '#aaa' }}>
                <p>No portfolio projects are available yet.</p>
              </div>
            ) : (
              Array.from(new Set(projects.map((project) => project.category))).map((category) => {
                const coverProject = projects.find((project) => project.category === category);
                if (!coverProject) return null;

                return (
                  <button
                    key={category}
                    type="button"
                    className={styles.categoryCard}
                    onClick={() => setSelectedCategory(category)}
                    aria-label={`Browse ${category} projects`}
                  >
                    <Image src={coverProject.thumbnail_url} alt={`${category} video project`} fill className="object-cover" />
                    <span className={styles.categoryOverlay}>
                      <span className={styles.playBtnCategory}><Play size={24} fill="#fff" aria-hidden="true" /></span>
                      <span className={styles.categoryTitle}>{category}</span>
                    </span>
                  </button>
                );
              })
            )}
          </div>
        ) : (
          <div>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 20px', marginBottom: '20px', maxWidth: '1200px', margin: '0 auto'}}>
              <h3 style={{textTransform: 'uppercase', color: '#FFC107', fontSize: '1.2rem'}}>{selectedCategory}</h3>
              <button className={styles.btnSecondary} onClick={() => setSelectedCategory(null)} style={{padding: '6px 12px', fontSize: '0.8rem'}}>
                &larr; Back
              </button>
            </div>
            <div className={styles.carouselContainer}>
              {projects.filter((project) => project.category === selectedCategory).map((project) => (
                <div key={project.id} className={styles.workCard}>
                  <Image src={project.thumbnail_url} alt={project.title} fill className="object-cover" />
                  <div className={styles.workOverlay}>
                    <button
                      className={styles.playBtn}
                      type="button"
                      aria-label={`Open video for ${project.title}`}
                      onClick={() => window.open(project.video_url, '_blank', 'noopener,noreferrer')}
                    >
                      <Play size={24} fill="#fff" aria-hidden="true" />
                    </button>
                    <span className={styles.workTitle} style={{textAlign: 'center'}}>{project.title}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>


      {/* Softwares */}
      <section>
        <div className={styles.sectionHeader} style={{ margin: '60px 0 30px' }}>
          <div className={styles.sectionSubtitle}>Softwares</div>
        </div>
        <div className={styles.softwares}>
          <div className={`${styles.adobeIcon} ${styles.pr}`}>Pr</div>
          <div className={`${styles.adobeIcon} ${styles.ae}`}>Ae</div>
          <div className={`${styles.adobeIcon} ${styles.me}`}>Me</div>
          <div className={styles.davinciIcon}>
            <SiDavinciresolve size={32} />
          </div>
          <div className={`${styles.adobeIcon} ${styles.ps}`}>Ps</div>
          <div className={`${styles.adobeIcon} ${styles.lr}`}>LrC</div>
        </div>
      </section>

      {/* My Services */}
      <section id="services" style={{ padding: '60px 0', width: '100%' }}>
        <div className={styles.sectionHeader} style={{ marginTop: 0, marginBottom: '40px' }}>
          <div className={styles.sectionSubtitle}>My Services</div>
        </div>
        <div style={{ width: '100%', padding: '0 20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Image 
            src={servicesBanner} 
            alt="S Square Studio services, including wedding highlights, birthday films, color grading, and photography"
            style={{ width: '100%', maxWidth: '1200px', height: 'auto', borderRadius: '12px', margin: '0 auto 40px auto' }} 
          />
          
          <div className={styles.largeServices} style={{ width: '100%', maxWidth: '1200px' }}>
            <div className={styles.largeServiceCard}>
              <Image src="/main-bg.jpg" alt="Cinematic portrait scene used to represent the travel film service" fill className="object-cover" style={{ objectFit: 'cover' }} />
              <div className={styles.workOverlay}>
                <button className={styles.playBtn}>
                  <Play size={24} fill="#fff" />
                </button>
                <span className={styles.largeServiceTitle}>Travel Film</span>
              </div>
            </div>
            <div className={styles.largeServiceCard}>
              <Image src="/bg-birthday.webp" alt="Birthday celebration scene with guests and a cake" fill className="object-cover" style={{ objectFit: 'cover' }} />
              <div className={styles.workOverlay}>
                <button className={styles.playBtn}>
                  <Play size={24} fill="#fff" />
                </button>
                <span className={styles.largeServiceTitle}>Product Promo</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews">
        <div className={styles.sectionSubtitle}>Clients Love <Heart size={16} fill="#FFC107" color="#FFC107" /></div>
        
        <div className={styles.reviewsGrid}>
          {isReviewsLoading ? (
            <p className={styles.emptyState} role="status">Loading client reviews...</p>
          ) : reviewsError ? (
            <p className={styles.errorState} role="alert">{reviewsError}</p>
          ) : reviews.map((review) => (
            <div className={styles.reviewCard} key={review.id}>
              <div className={styles.reviewerAvatar}>{(review.name || '?').charAt(0).toUpperCase()}</div>
              <div className={styles.reviewContent}>
                <h4>{review.name}</h4>
                <p>{review.text}</p>
                <div className={styles.stars} role="img" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} style={{ color: i < review.rating ? '#FFC107' : '#888' }} aria-hidden="true">★</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
          {!isReviewsLoading && !reviewsError && reviews.length === 0 && (
            <p className={styles.emptyState} role="status">No approved reviews yet.</p>
          )}
        </div>
        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <button
            className={styles.btnSecondary}
            type="button"
            onClick={() => {
              setSubmitMsg(null);
              setIsReviewModalOpen(true);
            }}
          >
            Submit a Review
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className={styles.footer}>
        <div className={styles.footerCta}>
          <div className={styles.ctaText}>
            <h3>Have a project in mind?</h3>
            <p>Let&apos;s create something amazing together!</p>
          </div>
          <div className={styles.contactInfoContainer}>
            <div className={styles.contactInfo}>
              <div className={styles.contactIcon}><MessageCircle size={24} /></div>
              <div className={styles.contactDetails}>
                <h4>+94 76 801 9190</h4>
              </div>
            </div>
            <div className={styles.contactInfo}>
              <div className={styles.contactIcon}><Mail size={24} /></div>
              <div className={styles.contactDetails}>
                <h4>
                  <a href="mailto:studiossquare11@gmail.com" style={{ color: 'inherit', textDecoration: 'none' }}>
                    studiossquare11@gmail.com
                  </a>
                </h4>
              </div>
            </div>
            <div className={styles.contactInfo}>
              <div className={styles.contactIcon}><MapPin size={24} /></div>
              <div className={styles.contactDetails}>
                <h4>Ilavalai, Jaffna</h4>
              </div>
            </div>
          </div>
          <Link href="https://wa.me/94768019190" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
            <button className={styles.btnPrimary}>
              <MessageCircle size={18} />
              WhatsApp Me
            </button>
          </Link>
        </div>
        
        <div className={styles.copyright}>
          &copy; {new Date().getFullYear()} S Square Studio. All Rights Reserved.
        </div>
      </footer>

      <a
        className={styles.whatsappFloat}
        href="https://wa.me/94768019190"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Start a WhatsApp conversation with S Square Studio"
      >
        <FaWhatsapp size={24} aria-hidden="true" />
        <span>WhatsApp</span>
      </a>

      {/* Review Modal */}
      {isReviewModalOpen && (
        <div className={styles.modalOverlay}>
          <div
            className={styles.modalContent}
            role="dialog"
            aria-modal="true"
            aria-labelledby="review-modal-title"
            aria-describedby="review-prompt"
          >
            <button
              className={styles.modalClose}
              type="button"
              aria-label="Close review form"
              onClick={() => {
                setIsReviewModalOpen(false);
                setSubmitMsg(null);
              }}
            >
              <X size={24} />
            </button>
            <h3 id="review-modal-title" style={{marginBottom: '20px'}}>Submit a Review</h3>
            {submitMsg?.kind === 'success' ? (
              <p className={styles.successMessage} role="status">{submitMsg.text}</p>
            ) : (
              <>
                {submitMsg?.kind === 'error' && (
                  <p className={styles.errorState} role="alert">{submitMsg.text}</p>
                )}
                <p className={styles.reviewPrompt} id="review-prompt">
                  Tell us about the project, what you liked most, and how the final video helped your work.
                </p>
                <form onSubmit={handleSubmitReview} className={styles.reviewForm}>
                <div className={styles.formGroup}>
                  <label htmlFor="review-name">Your Name</label>
                  <input 
                    id="review-name"
                    type="text" 
                    required 
                    value={newReview.name} 
                    onChange={e => setNewReview({...newReview, name: e.target.value})}
                    placeholder="Enter your name"
                  />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="review-text">Your Review</label>
                  <textarea 
                    id="review-text"
                    required 
                    rows={4}
                    value={newReview.text} 
                    onChange={e => setNewReview({...newReview, text: e.target.value})}
                    placeholder="Tell us about your experience..."
                  ></textarea>
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="review-rating">Rating (1-5)</label>
                  <input 
                    id="review-rating"
                    type="number" 
                    min="1" max="5" 
                    required 
                    value={newReview.rating} 
                    onChange={e => setNewReview({...newReview, rating: parseInt(e.target.value)})}
                  />
                </div>
                <button type="submit" className={styles.btnPrimary} disabled={isSubmitting}>
                  {isSubmitting ? 'Submitting...' : 'Submit Review'}
                </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
