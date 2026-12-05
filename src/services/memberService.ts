import { Member, MEMBERS_DATA } from '../data/members';

/**
 * Member Service Interface
 *
 * Provides an abstracted data access layer so components never depend
 * directly on local data structures. A future backend API or database
 * can replace these methods seamlessly.
 */
export interface MemberServiceInterface {
  getMembers(): Promise<Member[]>;
  getMemberBySlug(slug: string): Promise<Member | null>;
  getMemberById(id: string): Promise<Member | null>;
  searchMembers(query: string, department?: string): Promise<Member[]>;
}

class LocalMemberService implements MemberServiceInterface {
  private members: Member[] = MEMBERS_DATA;

  /**
   * Retrieves all member records
   */
  async getMembers(): Promise<Member[]> {
    return Promise.resolve([...this.members]);
  }

  /**
   * Retrieves a member record by their unique URL slug (e.g. 'sonu')
   */
  async getMemberBySlug(slug: string): Promise<Member | null> {
    const normalizedSlug = slug.toLowerCase().trim();
    const found = this.members.find(
      (m) => m.slug.toLowerCase() === normalizedSlug
    );
    return Promise.resolve(found ? { ...found } : null);
  }

  /**
   * Retrieves a member record by their stable internal ID (e.g. 'mtp-sonu')
   */
  async getMemberById(id: string): Promise<Member | null> {
    const normalizedId = id.toLowerCase().trim();
    const found = this.members.find(
      (m) => m.id.toLowerCase() === normalizedId
    );
    return Promise.resolve(found ? { ...found } : null);
  }

  /**
   * Searches members by query string (name, designation, member ID) and optional department filter
   */
  async searchMembers(query: string, department?: string): Promise<Member[]> {
    const q = query.toLowerCase().trim();
    const filtered = this.members.filter((m) => {
      const matchesDept = !department || department === 'ALL' || m.department?.toLowerCase() === department.toLowerCase();
      if (!matchesDept) return false;

      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.designation.toLowerCase().includes(q) ||
        m.memberId.toLowerCase().includes(q) ||
        m.company.toLowerCase().includes(q) ||
        (m.department && m.department.toLowerCase().includes(q))
      );
    });

    return Promise.resolve([...filtered]);
  }
}

// Export singleton instance
export const memberService: MemberServiceInterface = new LocalMemberService();
