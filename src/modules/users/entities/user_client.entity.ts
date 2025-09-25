import { Entity, Column, Index, Unique, ManyToOne, JoinColumn } from 'typeorm';
import { User } from 'src/modules/users/entities/user.entity';
import { ClientAwareEntity } from 'src/common/entities/client_aware.entity';

@Entity()
@Unique(['user_id', 'client_id'])
export class UserClient extends ClientAwareEntity {
  @Column()
  @Index()
  user_id: number;

  @ManyToOne(() => User, (user) => user.user_clients, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ type: 'boolean', default: false })
  is_primary_client: boolean;
}
